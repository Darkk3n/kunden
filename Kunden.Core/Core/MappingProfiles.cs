using AutoMapper;
using Kunden.Core.Customers;
using Kunden.Core.Dtos;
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

         CreateMap<Customer, CustomerDto>()
            .ForMember(dto => dto.BornDate, opt => opt.MapFrom(c => new DateOnly(c.BornDate.Year, c.BornDate.Month, c.BornDate.Day)))
            .ForMember(dto => dto.CustomerIRN, opt => opt.MapFrom(c => c.IRN))
            .ForMember(dto => dto.Addressirn, opt => opt.MapFrom(c => c.CustomerAdresses.First().IRN))
            .ForMember(dto => dto.Address1, opt => opt.MapFrom(c => c.CustomerAdresses.First().Address1))
            .ForMember(dto => dto.Address2, opt => opt.MapFrom(c => c.CustomerAdresses.First().Address2))
            .ForMember(dto => dto.Address3, opt => opt.MapFrom(c => c.CustomerAdresses.First().Address3))
            .ForMember(dto => dto.City, opt => opt.MapFrom(c => c.CustomerAdresses.First().City))
            .ForMember(dto => dto.State, opt => opt.MapFrom(c => c.CustomerAdresses.First().State))
            .ForMember(dto => dto.PostalCode, opt => opt.MapFrom(c => c.CustomerAdresses.First().PostalCode));

         CreateMap<CustomerRate, CustomerRateDto>()
            .ForMember(dto => dto.EventDate, opt => opt.MapFrom(c => new DateOnly(c.EventDate.Year, c.EventDate.Month, c.EventDate.Day)));

         CreateMap<Customer, CustomerSearchResult>()
            .ForMember(dto => dto.Rating,
               opt => opt.MapFrom(c => c.CustomerRates.Any() ? c.CustomerRates.Average(r => r.Rate) : 0m));
      }
   }
}
