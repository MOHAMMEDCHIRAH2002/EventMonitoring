using EventMonApi.Models;
using EventMonApi.Models.DataAnalytics;
using EventMonApi.Services;
using EventMonApi.Tools;
using EventMonApi.Tools.ErrorHandling;
using Microsoft.Ajax.Utilities;
using OSIsoft.AF;
using OSIsoft.AF.Asset;
using OSIsoft.AF.EventFrame;
using OSIsoft.AF.Search;
using OSIsoft.AF.Time;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web;
using System.Web.Http;
using System.Web.Http.Cors;

namespace EventMonApi.Controllers
{
    //[Authorize]
   // [EnableCors(origins: "http://localhost:4200", headers: "*", methods: "*")]
    public class ManualDataController : ApiController
    {

        private PISystem PISystem;
        private AFDatabase AFDB;
        private IAFData afData;
        public ManualDataController()
        {
            // Get the PISystem once and share within the application.
            if (PISystem == null)
                PISystem = new PISystems()[AppConfigHelper.PISystem];
            try
            {
                AFDB = PISystem.Databases[AppConfigHelper.AFDatabase];
                AFDB.Refresh();
                afData = new AFData();
            }
            catch (Exception e)
            {

                throw e;
            }

        }

        [HttpGet]
        [Route("api/shapes", Name = "GetManualDataShapes")]
        public IHttpActionResult GetManualDataShapes(string query)
        {            
            try
            {

                var res = afData.GetManualDataShapes(query, AFDB);

                return Ok(ServiceResult<IEnumerable<ManualDataShape>>.Success(res));
            }
            catch (Exception ex)
            {
                return Content(HttpStatusCode.InternalServerError, ServiceResult<string>.Failure(ex.Message));
            }
        }


        [HttpGet]
        [Route("api/entries", Name = "GetEntries")]
        public IHttpActionResult GetEntries(string query)
        {            
            try
            {
                if (query.Contains("Mensuelles"))
                {
                    var res = afData.GetDataEntryShapeWithValues(query, AFDB);
                    return Ok(ServiceResult<EntryDataValues>.Success(res));

                }
                else
                {
                    var res = afData.GetDataEntryShape(query, AFDB);
                    return Ok(ServiceResult<EntryDataValues>.Success(res));
                }

            }
            catch (Exception ex)
            {
                return Content(HttpStatusCode.InternalServerError, ServiceResult<string>.Failure(ex.Message));
            }
        }


        [HttpGet]
        [Route("api/entries/last", Name = "GetLastEntries")]
        public IHttpActionResult GetLastEntries(string query)
        {
            try
            {

                var res = afData.GetLastDataEntries(query, AFDB);

                return Ok(ServiceResult<IEnumerable<SimpleDataSet>>.Success(res));
            }
            catch (Exception ex)
            {
                return Content(HttpStatusCode.InternalServerError, ServiceResult<string>.Failure(ex.Message));
            }
        }

        [HttpPost]
        [Route("api/entries", Name = "SaveEntries")]
        public IHttpActionResult SaveEntries([FromBody] EntryDataValues entries)
        {

            try
            {
                var attributes = afData.GetAFAttributesMap(entries.Query, AFDB);
                var filteredvalues = entries.Values.Where(x => x.IsSet);
                if (filteredvalues.Any())
                {
                    string hour = "00:00:00";
                    if (entries.Query.Contains("Données Journallières"))
                    {
                        hour = afData.GetAFHourValue("Heure-Saisie-Jour", AFDB);
                    }
                    else if (entries.Query.Contains("Données Mensuelles"))
                    {
                        hour = afData.GetAFHourValue("Heure-Saisie-Mois", AFDB);
                    }
                    string fullDateTime = $"{entries.TimeStamp} {hour}";

                    //  Validation date
                    DateTime parsedDate;
                    if (!DateTime.TryParse(fullDateTime, out parsedDate))
                    {
                        return Content(HttpStatusCode.BadRequest, ServiceResult<string>.Failure("Format de date invalide."));
                    }

                    if (parsedDate > DateTime.Now)
                    {
                        return Content(HttpStatusCode.BadRequest, ServiceResult<string>.Failure("La date de saisie ne peut pas être dans le futur."));
                    }

                    var afvalues = afData.CreateAFValues(attributes, filteredvalues, new AFTime(fullDateTime));
                    var storingResult = afData.StoreValues(afvalues);

                    return Ok(ServiceResult<bool>.Success(storingResult));
                }

                return Ok(ServiceResult<bool>.Success(true));
            }
            catch (Exception ex)
            {
                return Content(HttpStatusCode.InternalServerError, ServiceResult<string>.Failure(ex.Message));
            }
        }


    }
}
