using EmployeeApi.Data;
using EmployeeApi.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace EmployeeApi.Controllers;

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
		=> await _db.Employees.AsNoTracking().OrderBy(e => e.Id).ToListAsync();

	[HttpGet("{id:int}")]
	public async Task<ActionResult<Employee>> GetById(int id)
	{
		var emp = await _db.Employees.FindAsync(id);
		return emp is null ? NotFound() : emp;
	}

	[HttpPost]
	public async Task<ActionResult<Employee>> Create(Employee employee)
	{
		_db.Employees.Add(employee);
		await _db.SaveChangesAsync();
		return CreatedAtAction(nameof(GetById), new { id = employee.Id }, employee);
	}

	[HttpPut("{id:int}")]
	public async Task<IActionResult> Update(int id, Employee updated)
	{
		if (id != updated.Id) return BadRequest();
		var exists = await _db.Employees.AnyAsync(e => e.Id == id);
		if (!exists) return NotFound();
		_db.Entry(updated).State = EntityState.Modified;
		await _db.SaveChangesAsync();
		return NoContent();
	}

	[HttpDelete("{id:int}")]
	public async Task<IActionResult> Delete(int id)
	{
		var emp = await _db.Employees.FindAsync(id);
		if (emp is null) return NotFound();
		_db.Employees.Remove(emp);
		await _db.SaveChangesAsync();
		return NoContent();
	}
}