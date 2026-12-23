---
title: How to Add Holiday Hours Schema for Christmas and New Year 2026–2027
slug: holiday-hours-schema
focus_keyword: Holiday Hours Schema
description: Learn how to add holiday hours schema for Christmas 2026 and New Year 2027 with JSON-LD examples for special opening hours and temporary closures.
date: 2026-12-23
updated: 2026-12-23
author: seoschemamarkup-admin
author_url: https://seoschemamarkup.com
image: /assets/img/blog/holiday-hours-schema.jpeg
tags:
  - Holiday Hours Schema
rating_value: 4.9
rating_count: 113
best_rating: 5
internal_links_nofollow: false
---

Imagine driving 20 minutes to your favorite restaurant on Christmas Eve, only to discover that it closed three hours earlier than usual. Google showed regular business hours, the website had outdated information, and nobody answered the phone.

For customers, this is frustrating. For businesses, it can mean lost revenue, negative reviews, and damaged trust.

With Christmas 2026 and New Year 2027 approaching, businesses across the United States are adjusting their operating schedules. Restaurants, retail stores, dental offices, shopping centers, and local service providers may operate shorter hours or close entirely during the holidays.

One way to communicate these changes clearly to search engines is by implementing holiday hours schema markup.

This guide explains how to add special opening hours, mark temporary holiday closures, and implement structured data using practical JSON-LD examples.

## **What Is Holiday Hours Schema?**

Holiday hours schema is structured data that communicates temporary changes to a business's regular operating hours. It helps search engines and other systems understand when a business opens early, closes late, operates reduced hours, or remains closed during specific holidays.

Schema.org provides the specialOpeningHoursSpecification property for exceptions to regular business hours. Google also documents date-specific openingHoursSpecification markup for seasonal schedules and closures. 

Businesses can use holiday hours markup for occasions such as:

- Christmas Eve
- Christmas Day
- New Year's Eve
- New Year's Day
- Thanksgiving
- Black Friday
- Independence Day
- Labor Day
- Temporary seasonal closures

If your website does not already contain structured business information, you can start with our free [Local Business Schema Generator](https://seoschemamarkup.com/local-business-schema-generator/) before adding holiday-specific exceptions.

## **Why Holiday Hours Matter for Local SEO**

During the holiday season, customers often search for businesses that are open at a specific time.

Common searches include:

- Restaurants open on Christmas Day near me
- Stores open on Christmas Eve 2026
- What time do stores close on New Year's Eve?
- Businesses open on January 1, 2027
- Emergency plumbers open on Christmas Day
- Coffee shops open on New Year's Day

Customers making these searches often have an immediate need. Accurate operating hours can help them decide whether to visit, call, or make a reservation.

### **Improve Customer Experience**

Publishing accurate holiday schedules helps customers plan their visits and avoid unnecessary trips.

### **Keep Business Information Consistent**

Your website, Google Business Profile, location pages, and structured data should communicate the same operating hours.

### **Help Search Engines Understand Temporary Changes**

Structured data allows businesses to communicate specific dates and opening times in a machine-readable format.

### **Support AI-Powered Search Experiences**

Clear, consistent business information can help search systems interpret operating schedules when answering time-sensitive questions.

However, implementing structured data does not guarantee higher rankings, AI citations, or a particular appearance in Google Search.

## **Christmas and New Year Holiday Hours for 2026–2027**

Before implementing structured data, prepare an accurate holiday schedule for your business.

The following example shows how a fictional US retail store might adjust its operating hours.

| **Holiday** | **Date** | **Example Business Hours** |
| Christmas Eve | Thursday, December 24, 2026 | 9:00 AM – 5:00 PM |
| Christmas Day | Friday, December 25, 2026 | Closed |
| Day After Christmas | Saturday, December 26, 2026 | 10:00 AM – 6:00 PM |
| New Year's Eve | Thursday, December 31, 2026 | 9:00 AM – 4:00 PM |
| New Year's Day | Friday, January 1, 2027 | Closed |

These are illustrative business hours. Replace them with your company's confirmed holiday schedule before publishing.

Display this information on your website so customers can see the same schedule that appears in your structured data.

## **OpeningHoursSpecification vs. SpecialOpeningHoursSpecification**

Understanding these two properties is important when implementing holiday schedules.

| **Feature** | **openingHoursSpecification** | **specialOpeningHoursSpecification** |
| Primary purpose | Regular or date-specific operating hours | Exceptions to regular hours |
| Weekly schedules | Yes | Generally unnecessary |
| Holiday schedules | Yes, with date restrictions | Yes |
| Temporary closures | Yes | Yes |
| Overrides regular hours | Depends on schedule implementation | Explicitly defined by Schema.org |
| Documented in Google's LocalBusiness guide | Yes | Not explicitly listed |

Schema.org defines specialOpeningHoursSpecification as a way to override ordinary opening hours. Google's LocalBusiness documentation demonstrates seasonal hours through openingHoursSpecification combined with validFrom and validThrough. 

For Google's documented implementation, use the date-specific approach explained below.

## **How to Add Holiday Hours Schema to Your Website**

Follow these steps to implement holiday opening hours correctly.

### **Step 1. Review Your Existing Business Schema**

Check whether your website already contains any of the following structured data types:

- LocalBusiness
- Restaurant
- Store
- Dentist
- MedicalClinic
- AutomotiveBusiness
- ProfessionalService

You can inspect your existing markup using our free [Schema Markup Validator](https://seoschemamarkup.com/schema-markup-validator/).

If your website already generates LocalBusiness structured data through an SEO plugin or website builder, update the existing business entity where possible.

Creating multiple independent business entities with conflicting operating hours can make your information harder to interpret.

### **Step 2. Identify Your Special Operating Hours**

Prepare a list of dates when your normal schedule changes.

For each holiday, confirm:

- The date of the operating change
- Whether the business will remain open
- The opening and closing times
- Whether the change applies to every location
- When normal operating hours resume

Use local business time when preparing your schedule.

### **Step 3. Add Date-Specific Structured Data**

JSON-LD is a convenient format for implementing structured data because it can be maintained separately from the visible page layout.

If you are unfamiliar with this format, our guide explaining [what JSON-LD is and how it works](https://seoschemamarkup.com/json-ld/) covers the fundamentals.

The following example demonstrates how to communicate holiday hours for a fictional retail store in Chicago.

## **Complete Holiday Hours Schema JSON-LD Example**

This example includes shorter hours on Christmas Eve and New Year's Eve, along with full-day closures on Christmas Day and New Year's Day.

<script type="application/ld+json">

{

  "@context": "https://schema.org",

  "@type": "Store",

  "@id": "https://example.com/chicago/#store",

  "name": "Example Retail Store",

  "url": "https://example.com/chicago/",

  "telephone": "+1-312-555-0148",

  "address": {

    "@type": "PostalAddress",

    "streetAddress": "123 Example Street",

    "addressLocality": "Chicago",

    "addressRegion": "IL",

    "postalCode": "60601",

    "addressCountry": "US"

  },

  "openingHoursSpecification": [

    {

      "@type": "OpeningHoursSpecification",

      "opens": "09:00",

      "closes": "17:00",

      "validFrom": "2026-12-24",

      "validThrough": "2026-12-24"

    },

    {

      "@type": "OpeningHoursSpecification",

      "opens": "00:00",

      "closes": "00:00",

      "validFrom": "2026-12-25",

      "validThrough": "2026-12-25"

    },

    {

      "@type": "OpeningHoursSpecification",

      "opens": "10:00",

      "closes": "18:00",

      "validFrom": "2026-12-26",

      "validThrough": "2026-12-26"

    },

    {

      "@type": "OpeningHoursSpecification",

      "opens": "09:00",

      "closes": "16:00",

      "validFrom": "2026-12-31",

      "validThrough": "2026-12-31"

    },

    {

      "@type": "OpeningHoursSpecification",

      "opens": "00:00",

      "closes": "00:00",

      "validFrom": "2027-01-01",

      "validThrough": "2027-01-01"

    }

  ]

}

</script>

This example focuses on holiday dates only. Preserve your regular weekly schedule when integrating these entries into your existing implementation, and check for overlapping or contradictory hours.

Replace the fictional business information with your actual company name, address, telephone number, website URL, and existing entity ID.

### **Understanding the Code**

| **Property** | **Purpose** |
| @type | Identifies the business or schedule type |
| @id | Identifies the business entity consistently |
| opens | Specifies the opening time |
| closes | Specifies the closing time |
| validFrom | Defines when the temporary schedule begins |
| validThrough | Defines when the temporary schedule ends |

Dates should follow the YYYY-MM-DD format, while operating times should use a 24-hour clock.

## **How to Mark a Business as Closed on Christmas Day**

If your business is closed all day on December 25, 2026, Google recommends setting both opening and closing times to midnight. 

Add the following entry to your existing openingHoursSpecification array.

{

  "@type": "OpeningHoursSpecification",

  "opens": "00:00",

  "closes": "00:00",

  "validFrom": "2026-12-25",

  "validThrough": "2026-12-25"

}

This indicates that the business remains closed throughout Christmas Day.

Avoid using the text "Closed" inside the opens or closes properties because these fields expect time values.

## **How to Use specialOpeningHoursSpecification for Holiday Hours**

Schema.org also provides a dedicated property for situations where temporary opening hours override the regular schedule.

For example, a restaurant that normally operates until 10:00 PM might close at 6:00 PM on Christmas Eve.

You can incorporate the following property into your existing Restaurant entity.

{

  "specialOpeningHoursSpecification": [

    {

      "@type": "OpeningHoursSpecification",

      "opens": "11:00",

      "closes": "18:00",

      "validFrom": "2026-12-24",

      "validThrough": "2026-12-24"

    },

    {

      "@type": "OpeningHoursSpecification",

      "opens": "00:00",

      "closes": "00:00",

      "validFrom": "2026-12-25",

      "validThrough": "2026-12-25"

    }

  ]

}

This property is useful for explicitly describing exceptions to ordinary opening hours. Support may vary across search engines and structured data consumers.

Restaurant owners can also explore our [restaurant schema guide for Google Maps and local SEO](https://seoschemamarkup.com/blog/restaurant-schema-google-maps-local-seo/) to understand how operating hours connect with menus, reservations, and location information.

## **How to Add Holiday Hours for a 24-Hour Business**

Some businesses continue operating throughout Christmas and New Year's Day.

Examples include emergency HVAC companies, convenience stores, towing services, and certain pharmacies.

Google's documented convention for indicating that a business operates throughout the day uses 00:00 as the opening time and 23:59 as the closing time. 

{

  "@type": "OpeningHoursSpecification",

  "opens": "00:00",

  "closes": "23:59",

  "validFrom": "2026-12-25",

  "validThrough": "2026-12-25"

}

Only use this schedule if the business genuinely provides the represented service throughout the day.

For example, a heating company offering emergency telephone support may still have a physical office that remains closed on Christmas Day. Its website should clearly distinguish emergency service availability from office opening hours.

## **How to Add Holiday Hours Schema in WordPress**

WordPress website owners can implement holiday structured data through an SEO plugin, custom code functionality, or their existing theme integration.

### **Using an SEO Plugin**

1. Open your WordPress dashboard.
2. Locate your existing Local SEO or business schema settings.
3. Check whether your plugin supports special opening hours.
4. Enter your confirmed holiday dates and operating times.
5. Save the changes and inspect the generated structured data.
6. Clear your website cache and test the live page.

### **Using Custom JSON-LD**

If your plugin does not support holiday exceptions, you can integrate custom JSON-LD through your existing schema implementation.

Keep the business entity ID consistent and avoid generating conflicting duplicate information.

Our [WordPress schema markup implementation guide](https://seoschemamarkup.com/blog/how-to-add-schema-markup-to-wordpress/) explains the available methods for adding structured data to WordPress websites.

## **Does Holiday Hours Schema Automatically Update Google Maps?**

No. Adding holiday hours schema to your website does not automatically change the hours displayed on your Google Business Profile or Google Maps.

You should update your Google Business Profile separately.

### **How to Update Holiday Hours on Google Business Profile**

1. Sign in to the Google account managing your business.
2. Open your Google Business Profile.
3. Select **Edit profile**.
4. Navigate to **Hours**.
5. Find **Special hours**.
6. Add or confirm your holiday dates.
7. Enter adjusted opening hours or mark the business as closed.
8. Save your changes.

Google recommends confirming holiday operating hours even when they remain unchanged.

Maintaining consistency between your business profile and website gives customers clearer information across multiple platforms.

## **Holiday Hours Schema for Businesses With Multiple Locations**

Businesses with multiple branches may follow different holiday schedules.

Consider a retail company with three locations.

| **Location** | **Christmas Eve** | **Christmas Day** |
| Chicago, Illinois | 9 AM – 5 PM | Closed |
| Dallas, Texas | 9 AM – 6 PM | Closed |
| Phoenix, Arizona | 10 AM – 4 PM | 10 AM – 2 PM |

Each location should communicate its actual holiday schedule through its corresponding location page and structured data.

Keep the following details specific to each branch:

- Business entity ID
- Physical address
- Telephone number
- Location page URL
- Holiday operating hours
- Google Business Profile information

Avoid publishing a single holiday schedule across every location when individual branches follow different operating hours.

## **7 Common Holiday Hours Schema Mistakes**

### **1. Using Outdated Holiday Dates**

Reusing last year's structured data without changing the year can leave search engines with outdated scheduling information.

### **2. Confusing Closed and Open 24 Hours**

These two configurations communicate very different schedules.

| **Opens** | **Closes** | **Meaning under Google's convention** |
| 00:00 | 00:00 | Closed all day |
| 00:00 | 23:59 | Open all day |

### **3. Forgetting the End Date**

Without a clearly defined end date, temporary operating hours may become ambiguous.

### **4. Publishing Hours That Customers Cannot See**

Holiday schedules should appear in visible website content and match the corresponding structured data.

### **5. Creating Duplicate Business Entities**

Multiple plugins and custom scripts can generate conflicting business information. Review the rendered website markup before adding another implementation.

### **6. Ignoring Google Business Profile**

Updating website structured data alone leaves another important source of customer information outdated.

### **7. Using the Wrong Time Format**

Use 17:00 instead of 5 PM when representing a 5:00 PM closing time in JSON-LD.

## **How to Validate Holiday Hours Schema**

After publishing your structured data, verify that the implementation works correctly.

### **Check JSON-LD Syntax**

Use the [free Schema Markup Validator](https://seoschemamarkup.com/schema-markup-validator/) to inspect your markup for syntax problems and missing information.

### **Check Schema.org Compatibility**

Use Schema.org's validator to confirm that properties are associated with appropriate entity types.

### **Check Google Rich Result Eligibility**

Use Google's Rich Results Test to inspect supported structured data on the live page.

Remember that Google's testing tool may not report every valid Schema.org property. Passing a validation test also does not guarantee that Google will display the information.

### **Inspect the Published Page**

Confirm that the correct holiday hours appear in the rendered page and that caching systems are not serving an older version.

Once your changes are live, you can request recrawling through Google Search Console's URL Inspection tool.

## **Holiday Hours SEO Checklist for 2026–2027**

Before Christmas and New Year's Day, review the following checklist.

- Confirm Christmas Eve opening and closing times.
- Confirm Christmas Day availability.
- Update New Year's Eve operating hours.
- Confirm New Year's Day closures.
- Publish a visible holiday schedule.
- Update LocalBusiness structured data.
- Include accurate start and end dates.
- Update Google Business Profile special hours.
- Review individual location pages.
- Validate your JSON-LD markup.
- Clear outdated website caches.
- Check your published business information after the holidays.

## **Frequently Asked Questions**

### **What is holiday hours schema markup?**

Holiday hours schema markup is structured data that describes temporary business operating schedules during holidays, including reduced opening hours, extended hours, and full-day closures.

### **How do I add Christmas hours to LocalBusiness schema?**

Add an OpeningHoursSpecification entry containing the relevant opening time, closing time, start date, and end date. For Christmas Day 2026, use 2026-12-25 as both date values when the exception applies to that day alone.

### **What is specialOpeningHoursSpecification?**

specialOpeningHoursSpecification is a Schema.org property that allows businesses to describe exceptions to their regular operating hours for specific dates or periods.

### **How do I show that my business is closed on Christmas Day?**

Set both opens and closes to 00:00 and specify Christmas Day as the start and end date of the closure.

### **Can I use holiday hours schema for New Year's Day 2027?**

Yes. Use 2027-01-01 as the date and enter the confirmed opening and closing times for your business.

### **Does holiday hours schema improve local SEO rankings?**

Holiday hours schema can help search engines interpret business schedules and support accurate local information. It does not guarantee a direct ranking improvement.

### **Should I remove holiday hours schema after Christmas?**

Date-specific entries have defined validity periods. Review your markup after the holiday season, remove obsolete exceptions when appropriate, and preserve your regular operating schedule.

### **Can restaurants use holiday hours schema?**

Yes. Restaurants can include special operating schedules within their existing Restaurant structured data to communicate holiday closures, reduced dining hours, or extended availability.

### **Is holiday hours schema supported by Google?**

Google documents seasonal opening hours and temporary closures using openingHoursSpecification, validFrom, and validThrough. Schema.org also provides specialOpeningHoursSpecification, although Google does not explicitly list that property in its LocalBusiness documentation. 

### **Do I need to update my holiday hours every year?**

Yes. Holiday schedules and operating arrangements can change annually. Review your dates and times before each holiday season.

## **Final Thoughts**

Accurate holiday operating hours help customers make informed decisions during one of the busiest times of the year.

Whether you manage a restaurant, retail store, dental practice, or local service company, updating your Christmas 2026 and New Year 2027 schedules can help prevent unnecessary confusion and missed customer opportunities.

Start by confirming your holiday schedule, publishing it on your website, and updating your Google Business Profile. Then implement the corresponding structured data and validate your changes.

Use our free [Local Business Schema Generator](https://seoschemamarkup.com/local-business-schema-generator/) to create your base business markup and [validate your structured data](https://seoschemamarkup.com/schema-markup-validator/) before publishing your holiday updates.
