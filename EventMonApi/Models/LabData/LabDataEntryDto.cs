using OSIsoft.AF.Search;
using OSIsoft.AF.Time;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace EventMonApi.Models
{
    public class LabDataEntryDto
    {
        public int Id { get; set; } = 0;
        public EventFrameDto EventFrame { get; set; }
        public IEnumerable<AFValueDto> Analyse { get; set; }
        public IEnumerable<AFValueDto> Criteria { get; set; }
        
    }
}