using System.Net.Http;
using System.Text.Json;
using Newtonsoft.Json.Linq;
using Apartment;

namespace Apartment.Repositories
{
    public class ApartmentRepository : IApartmentRepositories
    {
        private readonly HttpClient _httpClient;

        public ApartmentRepository(HttpClient httpClient)
        {
            _httpClient = httpClient;
        }

        public async Task<List<Apartment>> GetAveragePricesByCityAndYearAsync()
        {
            //var url = "https://data.gov.il/api/3/action/datastore_search?resource_id=4f4b011e-93d2-445b-8a5a-3ac2d32c14c8&limit=10000";
            var url = "https://data.gov.il/api/3/action/datastore_search?resource_id=d6d2046b-ccba-4d09-8778-ee9aa57cdf0c&limit=1000000";

            var response = await _httpClient.GetAsync(url);
            if (!response.IsSuccessStatusCode)
                return new List<Apartment>();

            var content = await response.Content.ReadAsStringAsync();
            var data = JObject.Parse(content)["result"]["records"];

            return data.Select(d => new Apartment
            {
                city = d["Lamas_name"]?.ToString(),
                year = int.TryParse(d["year"]?.ToString(), out var y) ? y : 0,
                AvgPrice3Rooms = double.TryParse(d["average price (NIS) 3 rooms apartments"]?.ToString(), out var avg3) ? avg3 : (double?)null
            })
            .Where(a => a.year > 0 && a.AvgPrice3Rooms.HasValue)
            .ToList();
        }
    }
}
