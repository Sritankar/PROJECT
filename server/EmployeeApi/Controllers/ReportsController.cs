using ClosedXML.Excel;
using EmployeeApi.Data;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using QuestPDF.Fluent;
using QuestPDF.Helpers;
using QuestPDF.Infrastructure;

namespace EmployeeApi.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class ReportsController : ControllerBase
{
	private readonly AppDbContext _db;
	public ReportsController(AppDbContext db) { _db = db; }

	[HttpGet("employees.xlsx")]
	public IActionResult EmployeesExcel()
	{
		using var workbook = new XLWorkbook();
		var ws = workbook.AddWorksheet("Employees");
		ws.Cell(1,1).Value = "Id";
		ws.Cell(1,2).Value = "Name";
		ws.Cell(1,3).Value = "Email";
		ws.Cell(1,4).Value = "Department";
		ws.Cell(1,5).Value = "Salary";
		int row = 2;
		foreach (var e in _db.Employees.OrderBy(e=>e.Id))
		{
			ws.Cell(row,1).Value = e.Id;
			ws.Cell(row,2).Value = $"{e.FirstName} {e.LastName}";
			ws.Cell(row,3).Value = e.Email;
			ws.Cell(row,4).Value = e.Department;
			ws.Cell(row,5).Value = e.Salary;
			row++;
		}
		using var stream = new MemoryStream();
		workbook.SaveAs(stream);
		stream.Position = 0;
		return File(stream.ToArray(), "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "employees.xlsx");
	}

	[HttpGet("employees.pdf")]
	public IActionResult EmployeesPdf()
	{
		QuestPDF.Settings.License = LicenseType.Community;
		var items = _db.Employees.OrderBy(e=>e.Id).ToList();
		byte[] pdf = Document.Create(container =>
		{
			container.Page(page =>
			{
				page.Margin(20);
				page.Header().Text("Employee Directory").SemiBold().FontSize(20);
				page.Content().Table(table =>
				{
					table.ColumnsDefinition(columns =>
					{
						columns.ConstantColumn(40);
						columns.RelativeColumn(2);
						columns.RelativeColumn();
						columns.RelativeColumn();
						columns.ConstantColumn(80);
					});
					table.Header(header =>
					{
						header.Cell().Element(CellStyle).Text("ID");
						header.Cell().Element(CellStyle).Text("Name");
						header.Cell().Element(CellStyle).Text("Email");
						header.Cell().Element(CellStyle).Text("Department");
						header.Cell().Element(CellStyle).Text("Salary");
						static IContainer CellStyle(IContainer container) => container.DefaultTextStyle(x=>x.SemiBold()).Padding(4).Background(Colors.Grey.Lighten3);
					});
					foreach (var e in items)
					{
						table.Cell().Padding(4).Text(e.Id);
						table.Cell().Padding(4).Text($"{e.FirstName} {e.LastName}");
						table.Cell().Padding(4).Text(e.Email);
						table.Cell().Padding(4).Text(e.Department);
						table.Cell().Padding(4).Text(e.Salary.ToString("F2"));
					}
				});
			});
		}).GeneratePdf();
		return File(pdf, "application/pdf", "employees.pdf");
	}
}