using ClosedXML.Excel;
using QuestPDF.Fluent;
using QuestPDF.Helpers;
using QuestPDF.Infrastructure;
using Ems.Api.Data;
using Microsoft.EntityFrameworkCore;

namespace Ems.Api.Services
{
    public interface IReportService
    {
        Task<byte[]> GenerateEmployeeDirectoryPdfAsync();
        Task<byte[]> GenerateEmployeeDirectoryExcelAsync();
    }

    public class ReportService : IReportService
    {
        private readonly AppDbContext _db;

        public ReportService(AppDbContext db)
        {
            _db = db;
        }

        public async Task<byte[]> GenerateEmployeeDirectoryPdfAsync()
        {
            var data = await _db.Employees.Include(e => e.Department).OrderBy(e => e.LastName).ToListAsync();

            var doc = Document.Create(container =>
            {
                container.Page(page =>
                {
                    page.Margin(20);
                    page.Header().Text("Employee Directory").FontSize(18).SemiBold();
                    page.Content().Table(table =>
                    {
                        table.ColumnsDefinition(columns =>
                        {
                            columns.RelativeColumn(2);
                            columns.RelativeColumn(2);
                            columns.RelativeColumn(3);
                            columns.RelativeColumn(2);
                            columns.RelativeColumn(2);
                        });

                        table.Header(header =>
                        {
                            header.Cell().Element(CellHeader).Text("First Name");
                            header.Cell().Element(CellHeader).Text("Last Name");
                            header.Cell().Element(CellHeader).Text("Email");
                            header.Cell().Element(CellHeader).Text("Department");
                            header.Cell().Element(CellHeader).Text("Salary");
                        });

                        foreach (var e in data)
                        {
                            table.Cell().Text(e.FirstName);
                            table.Cell().Text(e.LastName);
                            table.Cell().Text(e.Email);
                            table.Cell().Text(e.Department?.Name ?? "");
                            table.Cell().Text(e.Salary.ToString("C2"));
                        }
                    });
                });
            });

            static IContainer CellHeader(IContainer container) => container.DefaultTextStyle(x => x.SemiBold()).Background(Colors.Grey.Lighten3).Padding(2);

            return doc.GeneratePdf();
        }

        public async Task<byte[]> GenerateEmployeeDirectoryExcelAsync()
        {
            var data = await _db.Employees.Include(e => e.Department).OrderBy(e => e.LastName).ToListAsync();
            using var workbook = new XLWorkbook();
            var sheet = workbook.Worksheets.Add("Employees");
            sheet.Cell(1, 1).Value = "First Name";
            sheet.Cell(1, 2).Value = "Last Name";
            sheet.Cell(1, 3).Value = "Email";
            sheet.Cell(1, 4).Value = "Department";
            sheet.Cell(1, 5).Value = "Salary";

            var row = 2;
            foreach (var e in data)
            {
                sheet.Cell(row, 1).Value = e.FirstName;
                sheet.Cell(row, 2).Value = e.LastName;
                sheet.Cell(row, 3).Value = e.Email;
                sheet.Cell(row, 4).Value = e.Department?.Name;
                sheet.Cell(row, 5).Value = e.Salary;
                row++;
            }
            using var stream = new MemoryStream();
            workbook.SaveAs(stream);
            return stream.ToArray();
        }
    }
}
