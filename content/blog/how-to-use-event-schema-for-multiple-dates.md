---
title: How to Use Event Schema for Multiple Dates
slug: event-schema-multiple-dates
focus_keyword: Event schema for multiple dates
description: Learn how to use event schema for multiple dates, recurring events, and multi-day conferences with practical JSON-LD examples and Google guidelines.
date: 2026-12-18
updated: 2026-12-18
author: seoschemamarkup-admin
author_url: https://seoschemamarkup.com
image: /assets/img/blog/event-schema-multiple-dates.jpeg
tags:
  - Event schema for multiple dates
rating_value: 4.9
rating_count: 436
best_rating: 5
internal_links_nofollow: false
---

A theater sells tickets for Friday and Saturday. A conference sells one pass for Friday and Saturday. Both websites show the same two dates, but they need different event markup.

**Use one Event with a startDate and endDate when a single event spans several days. Give each separately ticketed performance its own URL and Event markup.** For a recurring free workshop, ask whether a visitor can choose a session and attend it independently.

That distinction determines which pages to build before you write any code.

## **How Many Event Pages Do You Need?**

Start with the choice a visitor makes at registration. Here’s how four common schedules translate into pages for Google’s event experience.

| **What Visitors Can Book** | **Event Detail Pages** | **Dates to Mark Up** |
| One weekend pass for a single festival | One | Opening through closing |
| Friday or Saturday theater tickets | Two | Each performance’s own times |
| Four independently bookable Saturday classes | Four | Each class’s own times |
| One concert with standard and VIP tickets | One | The concert’s times, with separate offers |

[Google’s event guidelines](https://developers.google.com/search/docs/appearance/structured-data/event) call for a unique detail page focused on each event. A calendar can still help visitors compare dates. Link each calendar entry to the page where someone can confirm the venue, time, and booking details.

If you’re setting up your first listing, the [event schema markup guide](https://seoschemamarkup.com/blog/event-schema-markup/) covers the basic fields. The tricky part is deciding which details change between performances.

## **Example 1. How to Add Schema for a Multi-Day Event**

Imagine a Chicago printmaking conference that opens Friday, June 11, 2027, at 9 a.m. and closes Saturday at 5 p.m. One registration covers both days. The conference page lists the daily agenda, including an overnight break.

The following example uses fictional venue details. Replace them with the information visitors can see on your page.

### **Multi-Day Event JSON-LD Example**

{

  "@context": "https://schema.org",

  "@type": "Event",

  "name": "Chicago Printmaking Conference",

  "startDate": "2027-06-11T09:00:00-05:00",

  "endDate": "2027-06-12T17:00:00-05:00",

  "location": {

    "@type": "Place",

    "name": "Example Arts Hall",

    "address": {

      "@type": "PostalAddress",

      "streetAddress": "120 Example Street",

      "addressLocality": "Chicago",

      "addressRegion": "IL",

      "postalCode": "60601",

      "addressCountry": "US"

    }

  }

}

The date range describes the conference as a whole. Leave individual talk times in the visible agenda. If you also sell a stand-alone evening workshop to the public, give that workshop its own listing and booking details.

Notice the time offset. Chicago observes daylight saving time in June. If your calendar repeats the conference in winter, calculate the offset for the new date and venue. Copying the June offset into a December listing can shift the displayed time by an hour.

## **Example 2. How to Add Event Schema for Multiple Performances**

Now imagine the same hall hosts a play on both evenings. Each performance runs from 7 to 9 p.m. A customer who buys a Friday ticket cannot use it on Saturday.

| **Field** | **Friday Page** | **Saturday Page** |
| Page path | /shows/june-11/ | /shows/june-12/ |
| startDate | 2027-06-11T19:00:00-05:00 | 2027-06-12T19:00:00-05:00 |
| endDate | 2027-06-11T21:00:00-05:00 | 2027-06-12T21:00:00-05:00 |
| Booking destination | Friday performance | Saturday performance |

Build the first listing in the [Event Schema Generator](https://seoschemamarkup.com/event-schema-generator/). Then create the second listing with its own dates and ticket destination. Keep the actual show title consistent across both pages.

A single Friday-to-Saturday range would describe a 26-hour event. That quick duration check often reveals a calendar template that selects the earliest start and latest finish across every available performance.

## **What If the Ticket Widget Uses a Dropdown?**

Choose Saturday, copy the page address and open it in a private browser window. Does Saturday remain selected? Can someone confirm the time before opening the checkout?

If the page resets to Friday, create a permanent detail URL for each performance. You can reuse one template.

Load the visible schedule, ticket button and [JSON-LD structured data](https://seoschemamarkup.com/json-ld/) from the same performance record.

Check that each page identifies its own preferred URL instead of pointing every canonical link to the season calendar.

## **How to Update Event Schema When One Date Changes**

Suppose Friday’s show moves to Sunday while Saturday’s show stays on schedule. Keep the affected listing accessible so anyone with the original link can find the update.

### **1. When the New Date Is Unknown**

Set eventStatus to https://schema.org/EventPostponed and keep the original startDate.

### **2. When the New Date Is Confirmed**

Use https://schema.org/EventRescheduled, update both times and record the original start date in previousStartDate.

### **3. When Other Performances Remain Unchanged**

Leave Saturday’s record alone. Check that a shared template hasn’t copied the change across the series.

Update the visible notice and checkout at the same time. A valid date in the code won’t help someone holding a ticket for the wrong night.

## **Frequently Asked Questions**

### **Can I use one eventSchedule for a weekly class?**

Schema.org supports [eventSchedule](https://schema.org/eventSchedule) for repeating patterns. For Google’s event experience, give independently bookable classes individual detail pages with explicit dates. A recurrence rule alone doesn’t provide those pages.

### **What if I know the event date but the time is undecided?**

Use a date such as 2027-06-11. Avoid entering midnight as a placeholder. Add the actual local time and offset when the organizer confirms them.

### **Can I use multiple Event schema objects on one page?**

Schema.org allows multiple Event objects on a page. However, Google’s event search experience requires a dedicated URL focused on each individual event. Create separate detail pages for independently bookable performances and link to them from your event calendar.

### **How do I validate event schema for multiple dates?**

Paste each snippet into the [Schema Markup Validator](https://seoschemamarkup.com/schema-markup-validator/), then test both live URLs in Google’s [Rich Results Test](https://search.google.com/test/rich-results).

Compare the detected dates with the ticket a visitor can actually select. A passing test cannot verify that checkout opens on the right performance.

## **Final Thoughts**

Implementing event schema for multiple dates becomes easier when you understand how visitors register, purchase tickets and attend each event.

Use a single date range for one continuous multi-day experience and dedicated event pages for independently bookable performances. Accurate dates, consistent booking information and properly implemented structured data help search engines understand your event schedule while making it easier for visitors to find the right listing.

Use our **free Event Schema Generator** to create your JSON-LD markup and validate each event before publishing.
