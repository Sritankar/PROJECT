using System.ComponentModel.DataAnnotations;

namespace Ems.Api.Dtos
{
    public class RegisterRequest
    {
        [Required, EmailAddress]
        public string Email { get; set; } = string.Empty;
        [Required]
        public string FullName { get; set; } = string.Empty;
        [Required]
        public string Password { get; set; } = string.Empty;
    }

    public class LoginRequest
    {
        [Required, EmailAddress]
        public string Email { get; set; } = string.Empty;
        [Required]
        public string Password { get; set; } = string.Empty;
    }

    public class EmployeeRequest
    {
        [Required, MaxLength(100)]
        public string FirstName { get; set; } = string.Empty;
        [Required, MaxLength(100)]
        public string LastName { get; set; } = string.Empty;
        [Required, EmailAddress]
        public string Email { get; set; } = string.Empty;
        [MaxLength(20)]
        public string? Phone { get; set; }
        [Range(0, double.MaxValue)]
        public decimal Salary { get; set; }
        public DateOnly? DateOfHire { get; set; }
        [Required]
        public int DepartmentId { get; set; }
    }

    public class DepartmentRequest
    {
        [Required, MaxLength(100)]
        public string Name { get; set; } = string.Empty;
        [MaxLength(256)]
        public string? Description { get; set; }
    }

    public class AttendanceRequest
    {
        [Required]
        public int EmployeeId { get; set; }
        [Required]
        public DateOnly Date { get; set; }
        [Required, MaxLength(20)]
        public string Status { get; set; } = "Present";
        [MaxLength(256)]
        public string? Note { get; set; }
    }
}
