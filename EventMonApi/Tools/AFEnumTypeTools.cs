using EventMonApi.Models;
using OSIsoft.AF.Asset;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.UI.WebControls;

namespace EventMonApi.Tools
{
    public static class AFEnumTypeTools
    {
        
        public static bool IsEnumAttribute(AFElementTemplate template, string attributeName)
        {
            return template.AttributeTemplates[attributeName].TypeQualifier is AFEnumerationSet;            
        }

        public static bool IsEnumAttribute(AFAttributeTemplate attribute)
        {
            return attribute.TypeQualifier is AFEnumerationSet;
        }

        public static bool IsEnumAttribute(AFAttribute attribute)
        {
            return attribute.TypeQualifier is AFEnumerationSet;
        }

        public static string GetEnumTypeName(AFEnumerationSet enumerationSet)
        {

            return $"{enumerationSet.Name}";
        }

        

        public static string GetEnumKey(AFAttribute attribute)
        {
            return attribute.Type == typeof(AFEnumerationValue) ? (attribute.TypeQualifier as AFEnumerationSet).Name : "";
        }

        public static IEnumerable<EnumDetails> GetEnumDetails(AFEnumerationSet enumerationSet)
        {
            var result = enumerationSet
                        .Select(e => new EnumDetails { ParentName = e.Parent.Name, Name = e.ShortName, EnumSet = e.EnumerationSet.Name });

            return result;
        }

        public static IEnumerable<EnumDetails> GetEnumDetails(AFAttribute attribute)
        {
            var enumerationSet = attribute.TypeQualifier as AFEnumerationSet;

            var result = enumerationSet
                        .Select(e => new EnumDetails { ParentName = e.Parent?.Name, Name = e.ShortName, EnumSet = e.EnumerationSet.Name });

            return result;
        }

        //public static KeyValuePair<string, IEnumerable<EnumDetails>> GetKeyValueOfEnumType()
    }
}