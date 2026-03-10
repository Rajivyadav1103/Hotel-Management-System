using Microsoft.AspNetCore.Mvc;

namespace Hotel_Management_System.Controllers
{
    public class HotelRoomListController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
