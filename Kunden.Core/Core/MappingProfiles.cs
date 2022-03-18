using AutoMapper;
using Kunden.Domain.Customers;
using Kunden.Domain.CustomerSearch;
using Kunden.Domain.Users;

namespace Kunden.Core.Core
{
	public class MappingProfiles : Profile
   {
      public MappingProfiles()
      {
         CreateMap<User, User>().ReverseMap();
         CreateMap<User, UserDto>().ReverseMap();
         CreateMap<Customer, CustomerSearchResult>().ReverseMap();         
      }
   }
}