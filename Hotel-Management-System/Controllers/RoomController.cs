using Hotel_Management_System.DAO;
using Microsoft.AspNetCore.Mvc;

namespace Hotel_Management_System.Controllers
{
    public class RoomController : Controller
    {
        ApplicationDbContext _context;
        public RoomController(ApplicationDbContext context)
        {
            _context = context;
        }
        public IActionResult Index()
        {
            return View();
        }


    }
}
