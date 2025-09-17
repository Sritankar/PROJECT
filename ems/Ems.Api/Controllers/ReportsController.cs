using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Ems.Api.Services;

namespace Ems.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class ReportsController : ControllerBase
    {
        private readonly IReportService _reportService;

        public ReportsController(IReportService reportService)
        {
            _reportService = reportService;
        }

        [HttpGet("employees/pdf")]
        public async Task<IActionResult> EmployeesPdf()
        {
            var bytes = await _reportService.GenerateEmployeeDirectoryPdfAsync();
            return File(bytes, "application/pdf", "employee-directory.pdf");
        }

        [HttpGet("employees/excel")]
        public async Task<IActionResult> EmployeesExcel()
        {
            var bytes = await _reportService.GenerateEmployeeDirectoryExcelAsync();
            return File(bytes, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "employee-directory.xlsx");
        }
    }
}
