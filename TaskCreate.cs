using Microsoft.Xrm.Sdk;
using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Linq;
using System.ServiceModel;
using System.Text;
using System.Threading.Tasks;

namespace MyPlugins
{
    public class TaskCreate : IPlugin
    {
        public void Execute(IServiceProvider serviceProvider)
        {
            // Extract the tracing service for use in debugging sandboxed plug-ins.  
            // If you are not registering the plug-in in the sandbox, then you do  
            // not have to add any tracing service related code.  
            ITracingService tracingService =
                (ITracingService)serviceProvider.GetService(typeof(ITracingService));

            // Obtain the execution context from the service provider.  
            IPluginExecutionContext context = (IPluginExecutionContext)
                serviceProvider.GetService(typeof(IPluginExecutionContext));

            // Obtain the organization service reference which you will need for  
            // web service calls.  
            IOrganizationServiceFactory serviceFactory =
                (IOrganizationServiceFactory)serviceProvider.GetService(typeof(IOrganizationServiceFactory));
            IOrganizationService service = serviceFactory.CreateOrganizationService(context.UserId);

            /* 

           
                *** Imporsanation**
            for the delgated user

            IOrganizationService adminservice = serviceFactory.CreateOrganizationService(new Guid(""));


            */



            // The InputParameters collection contains all the data passed in the message request.  
            if (context.InputParameters.Contains("Target") &&
                context.InputParameters["Target"] is Entity)
            {
                // Obtain the target entity from the input parameters.  
                Entity contact = (Entity)context.InputParameters["Target"];




                try
                {
                    // Plug-in business logic goes here.  
                    // Read form attribute values 
                    /* 

                   Shared variable, which we are using from Hello world plugin

                       string key = context.SharedVariables["key1"].ToString(); 

                 */

                    Entity taskRecord = new Entity("task");

                        // Single line of text 
                    taskRecord.Attributes.Add("subject", "follow up");
                    taskRecord.Attributes.Add("description", "please follow up on task");

                    //date 
                    taskRecord.Attributes.Add("scheduledend", DateTime.Now.AddDays(2));

                    // Priority (Option set)
                    taskRecord.Attributes.Add("prioritycode", new OptionSetValue (2));

                    //Parent record lookup attribute
                    // taskRecord.Attributes.Add("regardingobjectid", new EntityReference("contact" ,contact.Id));
                    // taskRecord.Attributes.Add("regardingobjectid", contact.ToEntityReference());
                    if (contact.Id != Guid.Empty)
                    {
                        taskRecord["regardingobjectid"] = contact.ToEntityReference();
                    }



                    Guid taskGuid = service.Create(taskRecord);

                }

                catch (FaultException<OrganizationServiceFault> ex)
                {
                    throw new InvalidPluginExecutionException("An error occurred in MyPlug-in.", ex);
                }

                catch (Exception ex)
                {
                    tracingService.Trace("MyPlugin: {0}", ex.ToString());
                    throw;
                }
            }
        }
    }
}
