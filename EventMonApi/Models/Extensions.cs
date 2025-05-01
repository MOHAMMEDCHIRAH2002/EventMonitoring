using EventMonApi.Models.Common;
using EventMonApi.Models.LabData;
using Microsoft.Ajax.Utilities;
using OSIsoft.AF.Asset;
using OSIsoft.AF.EventFrame;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Web;

namespace EventMonApi.Models
{
    public static class Extensions
    {
        public static StopEventDto ToDto(this StopEvent item)
        {

            if (item == null) return null;
            return new StopEventDto
            {

                ID = item.ID,
                Template = item.Template,
                Category = (item.Category?.Value as AFEnumerationValue)?.ShortName,
                Cause = (item.Cause?.Value as AFEnumerationValue)?.ShortName,
                OtherCause = item.OtherCause?.Value.ToString(),
                Duration = item.Duration.ToTimeSpan().TotalHours.ToString("0.00"),
                EndTime = item.EndTime.ToString("o"),
                StartTime = item.StartTime.ToString("o"),
                Equipment = item.Equipment,
                IsAcknowledged = item.IsAcknowledged,
                Name = item.Name,
                Type = (item.Type?.Value as AFEnumerationValue)?.ShortName
            };
        }

        public static IEnumerable<StopEventDto> ToDtos(this IEnumerable<StopEvent> items)
        {
            return items?.Select(ToDto);
        }

        public static StopEventDto ToStopEventDto(this AFEventFrame evf)
        {

            return null;
        }


        public static EventFrameDto ToDto(this AFEventFrame ef)
        {

            if (ef == null) return null;
            return new EventFrameDto
            {

                Id = ef.ID,
                Name = ef.Name,
                Template = ef.Template.ToString(),
                Element = ef.PrimaryReferencedElement.Name,
                ElementId = ef.PrimaryReferencedElement.ID,
                IsAcknowledged = ef.IsAcknowledged,
                Duration = ef.Duration.ToString(),
                StartTime = ef.StartTime.ToString(),
                EndTime = ef.EndTime.ToString()
            };
        }


        public static AFValueDto ToDto(this  AFValue afvalue)
        {
            return new AFValueDto
            {
                Attribute = afvalue.Attribute.Name,
                Id = afvalue.Attribute.UniqueID,
                TimeStamp = afvalue.Timestamp.ToString(),
                Uom = afvalue.Attribute.DisplayUOM?.Abbreviation,
                Type = afvalue.Attribute.Type.Name,
                Value = afvalue.Value
                
            };
        }

        public static IEnumerable<AFValueDto> ToDtos(this IEnumerable<AFValue> items)
        {
            return items?.Select(ToDto);
        }
        public static ElementDto ToDto(this Element obj)
        {
            if(obj == null) return null;
            return new ElementDto
            {
                Id = obj.Id,
                Name = obj.Name,
                Template = obj.Template,
            };
            
        }

        

        public static LabDataShapeDto ToDto(this LabDataShape obj)
        {
            if (obj == null) return null;

            return new LabDataShapeDto
            {
                Id = obj.Id,
                Name = obj.Name,
                Template = obj.Template,
                EventFrameTemplate = obj.EventFrameTemplate.Value?.ToString()
            };

        }


        public static IEnumerable<LabDataShapeDto> ToDto(this IEnumerable<LabDataShape> objList)
        {
            if (objList == null) return null;

            return objList.Select(ToDto);

        }


    }

}