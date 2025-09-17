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
    public class EmployeesController : ControllerBase
    {
        private readonly AppDbContext _db;

        public EmployeesController(AppDbContext db)
        {
            _db = db;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Employee>>> GetAll()
        {
            var list = await _db.Employees.Include(e => e.Department).OrderBy(e => e.LastName).ToListAsync();
            return Ok(list);
        }

        [HttpGet("{id:int}")]
        public async Task<ActionResult<Employee>> GetById(int id)
        {
            var emp = await _db.Employees.Include(e => e.Department).FirstOrDefaultAsync(e => e.Id == id);
            if (emp == null) return NotFound();
            return Ok(emp);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] EmployeeRequest dto)
        {
            if (!await _db.Departments.AnyAsync(d => d.Id == dto.DepartmentId)) return BadRequest("Invalid department");
            var entity = new Employee
            {
                FirstName = dto.FirstName,
                LastName = dto.LastName,
                Email = dto.Email,
                Phone = dto.Phone,
                Salary = dto.Salary,
                DateOfHire = dto.DateOfHire,
                DepartmentId = dto.DepartmentId
            };
            _db.Employees.Add(entity);
            await _db.SaveChangesAsync();
            return CreatedAtAction(nameof(GetById), new { id = entity.Id }, entity);
        }

        [HttpPut("{id:int}")]
        public async Task<IActionResult> Update(int id, [FromBody] EmployeeRequest dto)
        {
            var entity = await _db.Employees.FindAsync(id);
            if (entity == null) return NotFound();
            entity.FirstName = dto.FirstName;
            entity.LastName = dto.LastName;
            entity.Email = dto.Email;
            entity.Phone = dto.Phone;
            entity.Salary = dto.Salary;
            entity.DateOfHire = dto.DateOfHire;
            entity.DepartmentId = dto.DepartmentId;
            await _db.SaveChangesAsync();
            return NoContent();
        }

        [HttpDelete("{id:int}")]
        public async Task<IActionResult> Delete(int id)
        {
            var entity = await _db.Employees.FindAsync(id);
            if (entity == null) return NotFound();
            _db.Employees.Remove(entity);
            await _db.SaveChangesAsync();
            return NoContent();
        }
    }
}
