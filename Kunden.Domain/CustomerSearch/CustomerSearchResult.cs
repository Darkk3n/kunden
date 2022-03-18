namespace Kunden.Domain.CustomerSearch
{
	public class CustomerSearchResult
	{
		public Guid IRN { get; set; }

		public string INE { get; set; }

		public string CURP { get; set; }

		public string RFC { get; set; }

		public string FirstName { get; set; }

		public string LastName { get; set; }

		public DateTime BornDate { get; set; }

		public bool ActiveFlag { get; set; }
	}
}
