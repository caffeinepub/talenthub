import Map "mo:core/Map";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Blob "mo:core/Blob";
import Principal "mo:core/Principal";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";

actor {
  include MixinStorage();

  type ApplicationData = {
    id : Nat;
    user : Principal;
    name : Text;
    email : Text;
    resume : ?Blob;
    monthlySalary : Nat;
  };

  module ApplicationData {
    public func compare(a : ApplicationData, b : ApplicationData) : Order.Order {
      Nat.compare(a.id, b.id);
    };
  };

  var nextId = 0;

  let applications = Map.empty<Nat, ApplicationData>();

  // Postal Code is validated in frontend with regex, model for backend must also be used in single source of truth
  var _idCounter = 0;

  type ResumeFile = {
    filename : Text;
    content : Blob;
    size : Nat;
    mimeType : Text;
  };

  public shared ({ caller }) func submitApplication(
    name : Text,
    email : Text,
    mobile : Text,
    address : Text,
    city : Text,
    state : Text,
    postalCode : Text,
    education : Text,
    industry : Text,
    jobRole : Text,
    experienceYears : Nat,
    resume : ResumeFile,
  ) : async { id : Nat } {
    switch (applications.get(nextId)) {
      case (?existing) {
        if (existing.user == caller) {
          Runtime.trap("This user has already submitted an application for this ID");
        };
      };

      case (null) {
        if (resume.mimeType != "application/pdf") {
          Runtime.trap("Resume must be a PDF file");
        };

        if (resume.size >= 4000000) {
          Runtime.trap("Resume file must be less than 4MB");
        };

        let application : ApplicationData = {
          id = nextId;
          user = caller;
          name;
          email;
          resume = ?resume.content;
          monthlySalary = nextId * 1000;
        };

        applications.add(nextId, application);
        nextId += 1;
      };
    };
    { id = nextId };
  };

  public query ({ caller }) func getAllApplications() : async [ApplicationData] {
    let mapped = applications.values().toArray();
    mapped.sort();
  };

  public query ({ caller }) func getApplicationById(id : Nat) : async ApplicationData {
    switch (applications.get(id)) {
      case (null) { Runtime.trap("There exists no application with this id: " # id.toText()) };
      case (?application) { application };
    };
  };
};
