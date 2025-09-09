using System.Collections.Generic;
using System.Threading.Tasks;

namespace Apartment
{
    public interface IApartmentService
    {
        Task<List<Apartment>> GetAveragePricesLastYearsAsync(int yearsBack);
    }
}