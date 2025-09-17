using EmployeeManagement.Api.Data;
using EmployeeManagement.Api.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace EmployeeManagement.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class AttendanceController : ControllerBase
    {
        private readonly EmsDbContext _dbContext;

        public AttendanceController(EmsDbContext dbContext)
        {
            _dbContext = dbContext;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<AttendanceRecord>>> Get([FromQuery] int employeeId, [FromQuery] DateTime? from, [FromQuery] DateTime? to)
        {
            var query = _dbContext.AttendanceRecords.AsQueryable();
            if (employeeId > 0) query = query.Where(a => a.EmployeeId == employeeId);
            if (from.HasValue) query = query.Where(a => a.Date >= from.Value.Date);
            if (to.HasValue) query = query.Where(a => a.Date <= to.Value.Date);
            var items = await query.OrderByDescending(a => a.Date).ToListAsync();
            return Ok(items);
        }

        [HttpPost]
        public async Task<ActionResult<AttendanceRecord>> Create(AttendanceRecord record)
        {
            _dbContext.AttendanceRecords.Add(record);
            await _dbContext.SaveChangesAsync();
            return CreatedAtAction(nameof(Get), new { employeeId = record.EmployeeId, from = record.Date, to = record.Date }, record);
        }
    }
}

