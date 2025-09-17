using EmployeeManagement.Api.Models;
using EmployeeManagement.Api.Services;
using Microsoft.EntityFrameworkCore;

namespace EmployeeManagement.Api.Data
{
    public static class DbInitializer
    {
        public static async Task InitializeAsync(EmsDbContext dbContext, PasswordService passwordService)
        {
            await dbContext.Database.EnsureCreatedAsync();

            if (!await dbContext.Departments.AnyAsync())
            {
                var hr = new Department { Name = "HR", Description = "Human Resources" };
                var eng = new Department { Name = "Engineering", Description = "Engineering" };
                var sales = new Department { Name = "Sales", Description = "Sales" };

                dbContext.Departments.AddRange(hr, eng, sales);
                await dbContext.SaveChangesAsync();
            }

            if (!await dbContext.Users.AnyAsync())
            {
                passwordService.CreatePasswordHash("admin123", out var hash, out var salt);
                dbContext.Users.Add(new User
                {
                    Username = "admin",
                    PasswordHash = hash,
                    PasswordSalt = salt,
                    Role = "Admin"
                });
                await dbContext.SaveChangesAsync();
            }

            if (!await dbContext.Employees.AnyAsync())
            {
                var engineering = await dbContext.Departments.FirstAsync(d => d.Name == "Engineering");
                var hr = await dbContext.Departments.FirstAsync(d => d.Name == "HR");

                var alice = new Employee
                {
                    FirstName = "Alice",
                    LastName = "Johnson",
                    Email = "alice@example.com",
                    Phone = "+1-555-0101",
                    HireDate = DateTime.UtcNow.AddYears(-2),
                    Salary = 85000m,
                    DepartmentId = engineering.Id
                };

                var bob = new Employee
                {
                    FirstName = "Bob",
                    LastName = "Smith",
                    Email = "bob@example.com",
                    Phone = "+1-555-0102",
                    HireDate = DateTime.UtcNow.AddYears(-1),
                    Salary = 60000m,
                    DepartmentId = hr.Id
                };

                dbContext.Employees.AddRange(alice, bob);
                await dbContext.SaveChangesAsync();

                var days = Enumerable.Range(0, 30).Select(i => DateTime.UtcNow.Date.AddDays(-i));
                foreach (var day in days)
                {
                    dbContext.AttendanceRecords.Add(new AttendanceRecord
                    {
                        EmployeeId = alice.Id,
                        Date = day,
                        Status = AttendanceStatus.Present
                    });
                    dbContext.AttendanceRecords.Add(new AttendanceRecord
                    {
                        EmployeeId = bob.Id,
                        Date = day,
                        Status = (i: day.Day % 7) switch { 0 => AttendanceStatus.Leave, _ => AttendanceStatus.Present }
                    });
                }

                await dbContext.SaveChangesAsync();
            }
        }
    }
}

