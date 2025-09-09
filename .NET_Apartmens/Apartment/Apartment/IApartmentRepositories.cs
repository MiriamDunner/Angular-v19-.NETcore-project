
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Apartment.Repositories
{
    public interface IApartmentRepositories
    {
        Task<List<Apartment>> GetAveragePricesByCityAndYearAsync();
    }
}

