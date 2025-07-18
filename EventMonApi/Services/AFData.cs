using Antlr.Runtime.Tree;
using EventMonApi.Models;
using EventMonApi.Models.DataAnalytics;
using EventMonApi.Models.LabData;
using EventMonApi.Tools;
using EventMonApi.Tools.ErrorHandling;
using OSIsoft.AF;
using OSIsoft.AF.Asset;
using OSIsoft.AF.Data;
using OSIsoft.AF.EventFrame;
using OSIsoft.AF.Search;
using OSIsoft.AF.Time;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Net;
using System.Web;
using System.Web.UI;
using System.Web.WebPages;

namespace EventMonApi.Services
{
    public class AFData : IAFData
    {
        public IEnumerable<AFAttribute> FindAFAttributes(string query, AFDatabase afDb)
        {
            int count = 0;
            if (query == null || query.IsEmpty()) { 
                return Enumerable.Empty<AFAttribute>();
            }
            using (var search = new AFAttributeSearch(afDb, "FindTankLevel", $@"{query}"))
            {
                search.CacheTimeout = TimeSpan.FromMinutes(10);

                count = search.GetTotalCount();

                return search.FindObjects();
                Console.WriteLine("Found {0} Attributes.", count);
                foreach (AFAttribute item in search.FindObjects())
                {
                    Console.WriteLine("  Element {0} has {1} Attributes", item.Name, item.Attributes.Count);
                }
            }
        }

        public IDictionary<string, AFAttribute> GetAFAttributesMap(string query, AFDatabase afDb)
        {
            return FindAFAttributes(query, afDb).ToDictionary(att => att.Name.ToLower(), att => att);
        }

        public IList<AFValue> CreateAFValues(IDictionary<string, AFAttribute> attributes, IEnumerable<AFValueDto> dataEntries, AFTime timestamp)
        {
            var afvalues = dataEntries.Select(v => new AFValue(attributes[v.Attribute.ToLower()], v.Value, timestamp)).ToList();
            return afvalues;
        }

        public IList<AFValue> CreateAFValues(IDictionary<string, AFAttribute> attributes, IEnumerable<AFValueDto> dataEntries)
        {
            var afvalues = dataEntries.Select(v => new AFValue(attributes[v.Attribute.ToLower()], v.Value, new AFTime(v.TimeStamp))).ToList();
            return afvalues;
        }

        public bool StoreValues(IList<AFValue> _afvalues)
        {
            var errors = AFListData.UpdateValues(_afvalues, AFUpdateOption.Insert);

            if (errors != null && errors.HasErrors)
            {
                var str = string.Join("|", errors.Errors.Select(x => $"{x.Key}: {x.Value}"));
                throw new Exception(str);
            }
            
            return true;
        }

        public EntryDataValues GetDataEntryShape(string query, AFDatabase afDb)
        {
            var attrs = FindAFAttributes(query, afDb);
            //var values = new AFAttributeList(attrs).GetValue().ToDictionary(x => x.Attribute.Name.ToLower(), y => y.Value);

            var valueContainers = attrs.Select(attr => new AFValueDto { 
                Attribute = attr.Name,
                Id = attr.UniqueID,
                TimeStamp = "*",
                Uom = attr.DisplayUOM?.Abbreviation,
                Type = attr.Type.Name,                
                EnumKey = AFEnumTypeTools.GetEnumKey(attr)
            });

            var enumSets = attrs.Where(attribute => AFEnumTypeTools.IsEnumAttribute(attribute))
                                 .ToDictionary(attr => AFEnumTypeTools.GetEnumKey(attr), attr => AFEnumTypeTools.GetEnumDetails(attr));

            var shape = new EntryDataValues
            {
                Query = query,
                Values = valueContainers,
                EnumSets = enumSets
            };
            return shape;

        }


        public EntryDataValues GetDataEntryShapeWithValues(string query, AFDatabase afDb)
        {
            var attrs = FindAFAttributes(query, afDb);
            var values = new AFAttributeList(attrs).GetValue().ToDictionary(x => x.Attribute.Name.ToLower(), y => y.Value);

            var valueContainers = attrs.Select(attr => new AFValueDto
            {
                Attribute = attr.Name,
                Id = attr.UniqueID,
                TimeStamp = "*",
                Uom = attr.DisplayUOM?.Abbreviation,
                Type = attr.Type.Name,
                EnumKey = AFEnumTypeTools.GetEnumKey(attr),
                Value = values.ContainsKey(attr.Name.ToLower()) ? values[attr.Name.ToLower()].ToString() : null,
                IsSet = values.ContainsKey(attr.Name.ToLower()) && values[attr.Name.ToLower()] != null
            });

            var enumSets = attrs.Where(attribute => AFEnumTypeTools.IsEnumAttribute(attribute))
                                 .ToDictionary(attr => AFEnumTypeTools.GetEnumKey(attr), attr => AFEnumTypeTools.GetEnumDetails(attr));

            var shape = new EntryDataValues
            {
                Query = query,
                Values = valueContainers,
                EnumSets = enumSets
            };
            return shape;

        }

        public IEnumerable<SimpleDataSet> GetLastDataEntries(string query, AFDatabase afDb)
        {
            var attrs = FindAFAttributes(query, afDb);
            var values = new AFAttributeList(attrs).Data.RecordedValuesByCount(new AFTime("*"), 3, false, AFBoundaryType.Inside, null, false, new OSIsoft.AF.PI.PIPagingConfiguration(OSIsoft.AF.PI.PIPageType.EventCount, 5));

            var res = values.Select(a => new SimpleDataSet
            {
                Name = a.FirstOrDefault().Attribute.Name,
                Description = a.FirstOrDefault().Attribute.Description,
                Uom = a.FirstOrDefault().Attribute.DisplayUOM?.Abbreviation,
                Values = a.Select(v => new KeyValuePair<string, object>(v.Timestamp.ToString(), v.Value.ToString())).ToList()

            });

            return res;
           

        }

        public IEnumerable<ManualDataShape> GetManualDataShapes(string query, AFDatabase afDb)
        {
            return GetDataShapes<ManualDataShape>(query, afDb);          
        }

        public IList<AFValue> CreateAFValues(IDictionary<string, AFAttribute> attributes, EntryDataValues dataEntries)
        {
            return CreateAFValues(attributes, dataEntries.Values, new AFTime(dataEntries.TimeStamp));
        }

      

        public bool StoreLabData(IEnumerable<LabDataEntryDto> entries, AFDatabase afDb)
        {
            try
            {
                foreach (var item in entries)
                {
                    var eventDto = item.EventFrame;
                    var startTime = new AFTime(eventDto.StartTime);
                    var eventTemp = afDb.ElementTemplates[eventDto.Template];


                    AFEventFrame evFrame = new AFEventFrame(afDb, $"{eventDto.Template} ({eventDto.Element}) {startTime}", eventTemp);
                    
                    evFrame.SetStartTime(startTime);
                    
                    evFrame.SetEndTime(startTime+"+2s");
                
                    var labdataElt = AFElement.FindElement(afDb.PISystem, eventDto.ElementId);
                    
                    evFrame.PrimaryReferencedElement = labdataElt;
                    evFrame.ReferencedElements.Add(labdataElt.Parent);
                    

                    var afvalues = item.Analyse.Select(v => new AFValue(labdataElt.Attributes[v.Attribute.ToLower()], v.Value, new AFTime(eventDto.StartTime))).ToList();

                    StoreValues(afvalues);

                }

                afDb.CheckIn();           
            }
            catch (Exception)
            {

                throw;
            }



            return true;
        }

        public IEnumerable<LabDataEntryDto> GetLabDataEntries(LabDataEntryQuery query, AFDatabase afDb)
        {
            //throw new NotImplementedException();

            try
            {
                var efquery = $@"Template:'{query.Template}' Start:>='{query.StartTime}' End:<='{query.EndTime}' Element:{{Name:'{query.Element}'}}";

                using (var search = new AFEventFrameSearch(afDb, "FindEvents", AFEventFrameSearchMode.ForwardFromStartTime, new AFTime(query.StartTime), efquery))
                {
                    search.CacheTimeout = TimeSpan.FromMinutes(10);

                    var count = 0;
                    var efList = search.FindObjects(fullLoad: true);
                    var result = efList.Select((ef, index) => new LabDataEntryDto
                    {
                        Id = index,
                        EventFrame = ef.ToDto(),
                        Analyse = ef.Attributes.GetValue().ToDtos()
                     }).OrderByDescending(e => e.EventFrame.StartTime);

                    //return Ok(ServiceResult<IEnumerable<StopEventDto>>.Success(foundDynItems.ToDtos()));
                    return result;
                }
            }
            catch (Exception ex)
            {

                return null;

            }
        }

        public LabDataEntryDto GetLabDataEntry(LabDataEntryQuery query, AFDatabase afDb)
        {
            try
            {
                var efTemplate = afDb.ElementTemplates[query.Template];
                if (efTemplate != null)
                {
                    var attrs = efTemplate.GetAllAttributeTemplates()
                                          .Where(att => att.IsManualDataEntry)
                                          .Select(attr => new AFValueDto {
                                              Attribute = attr.Name,
                                              Id = attr.UniqueID,
                                              TimeStamp = "*",
                                              Uom = attr.DisplayUOM?.Abbreviation,
                                              Type = attr.Type.Name
                                          });

                    var ef = new EventFrameDto
                    {
                        //Element
                    };
                    var labdatacontainer = new LabDataEntryDto { 
                        EventFrame = ef,
                        Analyse = attrs
                    };

                    return labdatacontainer;
                }
                return null;
            }
            catch (Exception e)
            {

                throw e;
            }
            
        }

        public LabDataEntryDto GetLabDataEntry(string template, AFDatabase afDb)
        {
            try
            {   var query = new LabDataEntryQuery {  Template = template };
                return GetLabDataEntry(query, afDb);
            }
            catch (Exception e)
            {

                throw e;
            }

        }



        public IEnumerable<T> GetDataShapes<T>(string query, AFDatabase afDb) where T: class
        {
            int count;
            using (var search = new AFElementSearch(afDb, "FindManualData", $@"{query}"))
            {
                var foundDynItems = search.FindObjectFields<T>();
                return foundDynItems;
            }
        }

        public IEnumerable<T> GetLabDataElements<T>(string query, AFDatabase afDb) where T : class
        {
            int count;
            using (var search = new AFElementSearch(afDb, "FindManualData", $@"{query}"))
            {
                var foundDynItems = search.FindObjectFields<T>();
                return foundDynItems;
            }
        }

        public LabDataCriteriaTable GetLabDataCriteriaTable(string tablname, string query, AFDatabase afDb) 
        {
            var dt = afDb.Tables[tablname].Table;
            var rows = dt.Rows; //Select(query) ;

            var tbl = new LabDataCriteriaTable(dt.Columns.Count);
            for (int i = 0; i < dt.Columns.Count; i++)
            {
                tbl.Headers[i] = dt.Columns[i].ColumnName; 
            }


            foreach (DataRow row in rows)
            {
                var rowdata = new string[dt.Columns.Count];
                for (int i = 0; i < dt.Columns.Count; i++)
                {
                    rowdata[i] = row[dt.Columns[i]].ToString() ;
                }
                tbl.Values.Add(rowdata);
            }

            return tbl;
        }

        public string GetAFHourValue(string attributeName, AFDatabase afDb)
        {
            try
            {
                var parentElement = afDb.Elements["Données manuelles"];
                var attr = parentElement?.Attributes[attributeName];

                var val = attr?.GetValue();
                if (val != null && val.Value is DateTime dt)
                {
                    DateTime localTime = TimeZoneInfo.ConvertTimeFromUtc(DateTime.SpecifyKind(dt, DateTimeKind.Utc), TimeZoneInfo.Local);

                    return localTime.ToString("HH:mm:ss");
                }
                
            }
            catch (Exception e)
            {
                throw e;
            }

            return "00:00:00";
        }
    }
}