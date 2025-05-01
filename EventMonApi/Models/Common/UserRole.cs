using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace EventMonApi.Models.Common
{
    public enum UserRole
    {
        LabDataEditor,
        ManualDataEditor,
        DownTimeEventEditor,
        Admin
    }


    public static class UserIdentities
    {
        public const string LabDataEditor = "LabData";
        public const string ManualDataEditor = "ManualEntry";
        public const string DownTimeEventEditor = "EventData";
        public const string Admin = "SuperUser";

        public static string[] All = new string[] { Admin, ManualDataEditor, DownTimeEventEditor, LabDataEditor };
    }
}