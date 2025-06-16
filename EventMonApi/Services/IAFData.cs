using EventMonApi.Models;
using EventMonApi.Models.DataAnalytics;
using EventMonApi.Models.LabData;
using OSIsoft.AF;
using OSIsoft.AF.Asset;
using OSIsoft.AF.Time;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace EventMonApi.Services
{
    internal interface IAFData
    {
        IEnumerable<AFAttribute> FindAFAttributes(string query, AFDatabase afDb);
        IDictionary<string, AFAttribute> GetAFAttributesMap(string query, AFDatabase afDb);
        EntryDataValues GetDataEntryShapeWithValues(string query, AFDatabase afDb);
        EntryDataValues GetDataEntryShape(string query, AFDatabase afDb);
        IEnumerable<SimpleDataSet> GetLastDataEntries(string query, AFDatabase afDb);
        bool StoreValues(IList<AFValue> _afvalues);
        IList<AFValue> CreateAFValues(IDictionary<string, AFAttribute> attributes, IEnumerable<AFValueDto> dataEntries, AFTime timestamp);
        IList<AFValue> CreateAFValues(IDictionary<string, AFAttribute> attributes, IEnumerable<AFValueDto> dataEntries);
        IList<AFValue> CreateAFValues(IDictionary<string, AFAttribute> attributes, EntryDataValues dataEntries);

        IEnumerable<ManualDataShape> GetManualDataShapes(string query, AFDatabase afDb);

        String GetAFHourValue(string attributeName, AFDatabase afDb);

        ////LabData
        IEnumerable<T> GetLabDataElements<T>(string query, AFDatabase afDb) where T: class;
        LabDataCriteriaTable GetLabDataCriteriaTable(string tablname, string query, AFDatabase afDb);
        IEnumerable<T> GetDataShapes<T>(string query, AFDatabase afDb) where T: class;
        LabDataEntryDto GetLabDataEntry(LabDataEntryQuery query, AFDatabase afDb);
        LabDataEntryDto GetLabDataEntry(string template, AFDatabase afDb);
        IEnumerable<LabDataEntryDto> GetLabDataEntries(LabDataEntryQuery query, AFDatabase afDb);
        bool StoreLabData(IEnumerable<LabDataEntryDto> entries, AFDatabase afDb);



        ///Event Frame
        

    }
}
