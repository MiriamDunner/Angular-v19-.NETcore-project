using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Apartment.Repositories;

namespace Apartment
{
    public class ApartmentService : IApartmentService
    {
        private readonly IApartmentRepositories _repository;

        public ApartmentService(IApartmentRepositories repository)
        {
            _repository = repository;
        }

        public async Task<List<Apartment>> GetAveragePricesLastYearsAsync(int yearsBack)
        {
            var all = await _repository.GetAveragePricesByCityAndYearAsync();
            var fromYear = DateTime.Now.Year - yearsBack;
            return all.Where(a => a.year >= fromYear).ToList();
        }
    }
}