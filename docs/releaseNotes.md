Platform API version: 11087




# Major Changes (0 changes)


# Minor Changes (60 changes)

**/api/v2/responsemanagement/libraries/divisionviews/query** (2 changes)

* Path was added
* Operation POST was added

**/api/v2/telephony/calleridgroups/{callerIdGroupId}** (4 changes)

* Path was added
* Operation GET was added
* Operation PUT was added
* Operation DELETE was added

**/api/v2/telephony/calleridgroups** (3 changes)

* Path was added
* Operation GET was added
* Operation POST was added

**/api/v2/telephony/calleridgroups/search** (2 changes)

* Path was added
* Operation POST was added

**/api/v2/telephony/calleridgroups/effective/me** (2 changes)

* Path was added
* Operation GET was added

**/api/v2/workforcemanagement/agents/{agentId}/adherence/adjustments/{adjustmentId}** (1 change)

* Operation delete was added. Summary: Delete an adherence adjustment for the requested agent

**/api/v2/workforcemanagement/agents/{agentId}/adherence/adjustments** (2 changes)

* Path was added
* Operation POST was added

**/api/v2/workforcemanagement/businessunits/{businessUnitId}/adherence/adjustments/bulk** (1 change)

* Operation delete was added. Summary: Delete adherence adjustments in bulk for a business unit

**AnalyticsSurvey** (1 change)

* Enum value Message was added to property surveyType

**ViewFilter** (2 changes)

* Enum value webchat was added to property journeyActionMapTypes
* Enum value Message was added to property surveyTypes

**SelectedColumns** (1 change)

* Optional property columnWidth was added

**EventMessage** (5 changes)

* Enum value CAMPAIGN_WHATSAPP_DYNAMIC_MEDIA_REQUIRED was added to property code
* Enum value CAMPAIGN_WHATSAPP_DYNAMIC_MEDIA_NOT_ALLOWED was added to property code
* Enum value CAMPAIGN_WHATSAPP_INVALID_DYNAMIC_MEDIA_URL was added to property code
* Enum value CAMPAIGN_WHATSAPP_INVALID_MEDIA was added to property code
* Enum value OUTBOUND_BLENDING_QUEUE_LIMIT_EXCEEDED was added to property code

**KnowledgeSearchSetting** (1 change)

* Model was added

**Survey** (1 change)

* Enum value Message was added to property surveyType

**CreateSurveyResponse** (1 change)

* Enum value Message was added to property surveyType

**CallerId** (1 change)

* Model was added

**CallerIdGroup** (1 change)

* Model was added

**CallerIdGroupEntityListing** (1 change)

* Model was added

**CallerIdGroupsSearchResponse** (1 change)

* Model was added

**CallerIdGroupSearchCriteria** (1 change)

* Model was added

**CallerIdGroupSearchRequest** (1 change)

* Model was added

**CallerIdOwnerDomainEntityRef** (1 change)

* Model was added

**OwnedCallerId** (1 change)

* Model was added

**OwnedCallerIdPagedEntityListing** (1 change)

* Model was added

**UpdateAdherenceAdjustmentAdminRequest** (1 change)

* Optional property submitterNotes was added

**AddAdherenceAdjustmentAdminRequest** (1 change)

* Model was added

**AgentQueryAdherenceAdjustmentsRequest** (1 change)

* Optional property submitterIds was added

**BuQueryAdherenceAdjustmentsRequest** (1 change)

* Optional property submitterIds was added

**BulkOpportunitiesError** (2 changes)

* Enum value MealBreakBaselineChanged was added to property errorCode
* Enum value ScheduleChangeRulesBlocked was added to property errorCode

**AgentOpportunityEnrollmentResult** (4 changes)

* Enum value MealBreakBaselineChanged was added to property systemMessageCode
* Enum value ScheduleChangeRulesBlocked was added to property systemMessageCode
* Optional property shiftActivityRuleEvaluation was added
* Optional property scheduleChangeConstraintEvaluation was added

**OpportunityScheduleChangeConstraintEvaluation** (1 change)

* Model was added

**OpportunityShiftActivityRuleEvaluation** (1 change)

* Model was added

**QueryOpportunityEnrollmentResult** (4 changes)

* Enum value MealBreakBaselineChanged was added to property systemMessageCode
* Enum value ScheduleChangeRulesBlocked was added to property systemMessageCode
* Optional property shiftActivityRuleEvaluation was added
* Optional property scheduleChangeConstraintEvaluation was added

**OpportunityResult** (2 changes)

* Enum value MealBreakBaselineChanged was added to property systemMessageCode
* Enum value ScheduleChangeRulesBlocked was added to property systemMessageCode

**OpportunityResultWithAgentIds** (2 changes)

* Enum value MealBreakBaselineChanged was added to property systemMessageCode
* Enum value ScheduleChangeRulesBlocked was added to property systemMessageCode

**CreateJoinVideoResponse** (2 changes)

* Optional property dateJoinCodeExpires was added
* Optional property joinCodeExpiresInMs was added


# Point Changes (4 changes)

**GET /api/v2/externalcontacts/contacts/exports** (1 change)

* Description was changed for parameter divisionIds

**GET /api/v2/externalcontacts/notes/exports** (1 change)

* Description was changed for parameter divisionIds

**GET /api/v2/externalcontacts/organizations/exports** (1 change)

* Description was changed for parameter divisionIds

**GET /api/v2/externalcontacts/relationships/exports** (1 change)

* Description was changed for parameter divisionIds
