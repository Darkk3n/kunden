using System.Text.Json;
using System.Text.Json.Serialization;

namespace Kunden.Api.Shared
{
   public class DateOnlyConverter : JsonConverter<DateOnly>
   {
      private readonly string format;

      public DateOnlyConverter(string format)
      {
         this.format = format;
      }

      public override DateOnly Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
      {
         return DateOnly.FromDateTime(reader.GetDateTime());
      }

      public override void Write(Utf8JsonWriter writer, DateOnly value, JsonSerializerOptions options)
      {
         var isoDate = value.ToString(format);
         writer.WriteStringValue(isoDate);
      }
   }
}