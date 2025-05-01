export class UserIdentities {
    static readonly LabDataEditor = 'LabData';
    static readonly ManualDataEditor = 'ManualEntry';
    static readonly DownTimeEventEditor = 'EventData';
    static readonly Admin = 'SuperUser';
  
    static All: string[] = [
      UserIdentities.Admin,
      UserIdentities.ManualDataEditor,
      UserIdentities.DownTimeEventEditor,
      UserIdentities.LabDataEditor
    ];

    static withAdmin(role: string) :string[] {
      return [UserIdentities.Admin, role];
    }

    
  }