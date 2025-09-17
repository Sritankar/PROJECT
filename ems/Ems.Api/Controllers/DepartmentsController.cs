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
    public class DepartmentsController : ControllerBase
    {
        private readonly AppDbContext _db;

        public DepartmentsController(AppDbContext db)
        {
            _db = db;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Department>>> GetAll()
        {
            var list = await _db.Departments.OrderBy(d => d.Name).ToListAsync();
            return Ok(list);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] DepartmentRequest dto)
        {
            if (await _db.Departments.AnyAsync(d => d.Name == dto.Name)) return Conflict("Department exists");
            var entity = new Department { Name = dto.Name, Description = dto.Description };
            _db.Departments.Add(entity);
            await _db.SaveChangesAsync();
            return CreatedAtAction(nameof(GetAll), new { id = entity.Id }, entity);
        }

        [HttpPut("{id:int}")]
        public async Task<IActionResult> Update(int id, [FromBody] DepartmentRequest dto)
        {
            var entity = await _db.Departments.FindAsync(id);
            if (entity == null) return NotFound();
            entity.Name = dto.Name;
            entity.Description = dto.Description;
            await _db.SaveChangesAsync();
            return NoContent();
        }

        [HttpDelete("{id:int}")]
        public async Task<IActionResult> Delete(int id)
        {
            var entity = await _db.Departments.FindAsync(id);
            if (entity == null) return NotFound();
            _db.Departments.Remove(entity);
            await _db.SaveChangesAsync();
            return NoContent();
        }
    }
}
