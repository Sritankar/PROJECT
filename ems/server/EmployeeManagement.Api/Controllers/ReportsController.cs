using System.Globalization;
using System.Text;
using EmployeeManagement.Api.Data;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using OfficeOpenXml;
using QuestPDF.Fluent;
using QuestPDF.Helpers;
using QuestPDF.Infrastructure;

namespace EmployeeManagement.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class ReportsController : ControllerBase
    {
        private readonly EmsDbContext _dbContext;

        public ReportsController(EmsDbContext dbContext)
        {
            _dbContext = dbContext;
        }

        [HttpGet("employees.xlsx")]
        public async Task<IActionResult> EmployeesExcel()
        {
            ExcelPackage.LicenseContext = LicenseContext.NonCommercial;
            using var package = new ExcelPackage();
            var sheet = package.Workbook.Worksheets.Add("Employees");
            sheet.Cells[1, 1].Value = "First Name";
            sheet.Cells[1, 2].Value = "Last Name";
            sheet.Cells[1, 3].Value = "Email";
            sheet.Cells[1, 4].Value = "Department";
            sheet.Cells[1, 5].Value = "Hire Date";
            sheet.Cells[1, 6].Value = "Salary";

            var employees = await _dbContext.Employees.Include(e => e.Department).AsNoTracking().ToListAsync();
            var row = 2;
            foreach (var e in employees)
            {
                sheet.Cells[row, 1].Value = e.FirstName;
                sheet.Cells[row, 2].Value = e.LastName;
                sheet.Cells[row, 3].Value = e.Email;
                sheet.Cells[row, 4].Value = e.Department?.Name;
                sheet.Cells[row, 5].Value = e.HireDate.ToString("yyyy-MM-dd");
                sheet.Cells[row, 6].Value = e.Salary;
                row++;
            }

            var bytes = await package.GetAsByteArrayAsync();
            return File(bytes, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "employees.xlsx");
        }

        [HttpGet("employees.pdf")]
        public async Task<IActionResult> EmployeesPdf()
        {
            QuestPDF.Settings.License = LicenseType.Community;
            var employees = await _dbContext.Employees.Include(e => e.Department).AsNoTracking().ToListAsync();

            var document = Document.Create(container =>
            {
                container.Page(page =>
                {
                    page.Margin(20);
                    page.Header().Text("Employee Directory").SemiBold().FontSize(20).FontColor(Colors.Blue.Darken2);
                    page.Content().Table(table =>
                    {
                        table.ColumnsDefinition(columns =>
                        {
                            columns.ConstantColumn(80);
                            columns.ConstantColumn(80);
                            columns.RelativeColumn(2);
                            columns.RelativeColumn();
                            columns.ConstantColumn(80);
                        });

                        table.Header(header =>
                        {
                            header.Cell().Text("First");
                            header.Cell().Text("Last");
                            header.Cell().Text("Email");
                            header.Cell().Text("Department");
                            header.Cell().Text("Salary");
                        });

                        foreach (var e in employees)
                        {
                            table.Cell().Text(e.FirstName);
                            table.Cell().Text(e.LastName);
                            table.Cell().Text(e.Email);
                            table.Cell().Text(e.Department?.Name ?? "");
                            table.Cell().Text(e.Salary.ToString("C", CultureInfo.InvariantCulture));
                        }
                    });
                });
            });

            var bytes = document.GeneratePdf();
            return File(bytes, "application/pdf", "employees.pdf");
        }
    }
}

