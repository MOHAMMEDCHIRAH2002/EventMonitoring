using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace EventMonApi.Models
{
    public class EntryDataValues
    {  
        public int Id { get; set; }
        public string Name { get; set; }

        public string TimeStamp { get; set; }

        public string Query { get; set; }

        public IEnumerable<AFValueDto> Values { get; set; }
    }
}