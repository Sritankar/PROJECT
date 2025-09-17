using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Ems.Api.Data;
using Ems.Api.Models;
using Ems.Api.Dtos;

namespace Ems.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class AttendanceController : ControllerBase
    {
        private readonly AppDbContext _db;

        public AttendanceController(AppDbContext db)
        {
            _db = db;
        }

        [HttpGet("employee/{employeeId:int}")]
        public async Task<ActionResult<IEnumerable<Attendance>>> GetByEmployee(int employeeId)
        {
            var list = await _db.Attendances.Where(a => a.EmployeeId == employeeId).OrderByDescending(a => a.Date).ToListAsync();
            return Ok(list);
        }

        [HttpPost]
        public async Task<IActionResult> Mark([FromBody] AttendanceRequest dto)
        {
            if (!await _db.Employees.AnyAsync(e => e.Id == dto.EmployeeId)) return BadRequest("Invalid employee");
            var exists = await _db.Attendances.AnyAsync(a => a.EmployeeId == dto.EmployeeId && a.Date == dto.Date);
            if (exists) return Conflict("Attendance already marked for this date");
            var entity = new Attendance { EmployeeId = dto.EmployeeId, Date = dto.Date, Status = dto.Status, Note = dto.Note };
            _db.Attendances.Add(entity);
            await _db.SaveChangesAsync();
            return Ok(entity);
        }
    }
}
