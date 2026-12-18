---
title: How to Add ProfilePage Schema to an Author Bio
slug: profilepage-schema-author-bio
focus_keyword: ProfilePage schema
description: Learn how to add ProfilePage schema to author bios, connect article bylines, and validate structured data with practical JSON-LD examples.
date: 2026-12-18
updated: 2026-12-18
author: seoschemamarkup-admin
author_url: https://seoschemamarkup.com
image: /assets/img/blog/profilepage-schema-author-bio.jpeg
tags:
  - ProfilePage schema
rating_value: 4.8
rating_count: 216
best_rating: 5
internal_links_nofollow: false
---

Click a byline on your website. If it opens a page with the writer’s name, a biography and links to their work, you have a good candidate for ProfilePage schema. If it opens a list of posts credited to “Admin,” start by fixing the destination.

**ProfilePage schema is a structured data type that helps search engines understand the individual or organization featured on a dedicated profile page.** It allows website owners to communicate information about an author’s identity, professional background and published work.

To implement ProfilePage schema for an author, set mainEntity to the Person the page describes. On each article, use author.url to point readers and search engines back to that biography.

The two pages serve different purposes, and the connection between them is worth testing.

## **Which Pages Qualify for ProfilePage Schema?**

[Google’s profile page guidelines](https://developers.google.com/search/docs/appearance/structured-data/profile-page) focus on pages about a single person or organization affiliated with the website.

For a publication, the most useful question is whether a reader can tell whose profile they have opened.

| **Page Type** | **Recommended Schema Approach** |
| Staff writer’s biography and recent articles | ProfilePage with Person as mainEntity |
| Employee profile page | ProfilePage with Person as mainEntity |
| Staff directory with multiple profiles | Link to individual biographies from the directory |
| Article with a short author biography | Use the article’s author property |
| Company profile on a community platform | ProfilePage with Organization as mainEntity when eligible |
| Personal blog’s About Me page | ProfilePage when focused on one individual |

A news story about a visiting musician is still a story. Even if it includes a full biography, the musician’s appearance in the article doesn’t establish an affiliation with the publication.

## **Step 1. Choose One Public Author Bio URL**

Imagine an editor named Maya Chen writes for a design magazine. Her author byline links to /author/maya/, but the staff directory sends readers to /team/maya-chen/.

One page shows her latest articles. The other contains her professional biography.

Open both pages as a signed-out visitor. Choose the destination that gives readers the best answer to “Who wrote this?”

For this example, the magazine adds Maya’s recent articles to her staff biography and points its article bylines there.

A useful author profile should include relevant information such as:

- Full name
- Professional photograph
- Current job title
- Professional background
- Areas of expertise
- Relevant qualifications
- Links to published articles
- Verified professional profiles

Check these details with the writer before publishing. If a field is missing, leave it out until you can confirm it.

Our [Person schema guide](https://seoschemamarkup.com/blog/person-schema/) explains which structured data properties can describe an individual.

## **Step 2. Create ProfilePage Schema Using JSON-LD**

Once your author biography is complete, you can add structured data that describes the relationship between the profile page and its author.

Here’s a fictional author profile written in [JSON-LD structured data](https://seoschemamarkup.com/json-ld/).

Replace the sample URLs and personal details with information displayed on your own website.

### **ProfilePage Schema JSON-LD Example**

{

  "@context": "https://schema.org",

  "@type": "ProfilePage",

  "@id": "https://example.com/team/maya-chen/#profile",

  "url": "https://example.com/team/maya-chen/",

  "mainEntity": {

    "@type": "Person",

    "@id": "https://example.com/team/maya-chen/#person",

    "name": "Maya Chen",

    "jobTitle": "Design Editor",

    "description": "Maya covers typography and independent publishing.",

    "url": "https://example.com/team/maya-chen/"

  }

}

The two identifiers serve different purposes. The identifier ending in #profile identifies the web page, while the identifier ending in #person identifies Maya.

These suffixes are a naming convention you can choose. If your publishing system already assigns Maya a stable identifier, reuse it.

### **Important ProfilePage Schema Properties**

| **Property** | **Purpose** |
| @type | Identifies the structured data type |
| @id | Provides a consistent entity identifier |
| mainEntity | Identifies the primary subject of the profile |
| name | Specifies the author’s name |
| jobTitle | Describes the author’s professional role |
| description | Provides a short professional biography |
| image | References the author’s profile photograph |
| sameAs | Connects relevant external identity profiles |
| url | Identifies the public profile URL |

For Google’s profile page feature, mainEntity is required. Supply the person’s name. When a handle is the only public identity available, Google allows that handle as the name. You can also use alternateName if name is unavailable.

## **Step 3. Connect ProfilePage Schema With Article Bylines**

Open an article Maya wrote. The visible byline should link to her chosen biography. Then inspect the author property inside the existing Article or BlogPosting markup.

The following example shows the author field to use inside that object. Merge it with your existing markup to avoid creating a second article record.

{

  "author": {

    "@type": "Person",

    "@id": "https://example.com/team/maya-chen/#person",

    "name": "Maya Chen",

    "url": "https://example.com/team/maya-chen/"

  }

}

[Google’s article documentation](https://developers.google.com/search/docs/appearance/structured-data/article) recommends a URL that uniquely identifies the author.

The magazine homepage would give every writer the same destination. Maya’s biography allows readers to check her background and discover her other published work.

If your website lacks article structured data, use the [Article Schema Generator](https://seoschemamarkup.com/article-schema-generator/) as a starting point.

Compare its output with any structured data your existing SEO plugin already creates.

## **Step 4. Test Your Author Profile Schema**

A website template can pass a syntax check while incorrectly assigning every article to the same author.

Pick another writer, open one of their articles, and repeat the following checks.

1. Follow the visible byline to the second writer’s biography.
2. Compare the article’s author.url with the final address after any redirects.
3. Check that mainEntity.name matches the writer displayed on the profile.
4. Confirm that each writer has a different Person identifier.
5. Verify that every article references the correct author.

If both profiles identify Maya, check whether the template pulls information from a fixed website administrator account.

Correct the data source before applying the template to additional authors.

## **How ProfilePage Schema Supports SEO, AEO and GEO**

Accurate author information helps readers and search systems understand who created a particular piece of content.

ProfilePage structured data can support several aspects of search optimization.

### **Search Engine Optimization (SEO)**

Consistent author identifiers and profile URLs help search engines associate published content with its creator.

### **Answer Engine Optimization (AEO)**

Clear biographies, professional qualifications and relevant areas of expertise provide useful context when search systems interpret content and its sources.

### **Generative Engine Optimization (GEO)**

Consistent author information across articles, biographies and relevant external profiles can help AI-powered systems distinguish between individuals with similar names.

Structured data alone cannot guarantee higher rankings, improved E-E-A-T assessments or citations in AI-generated answers. Accurate information and trustworthy content remain essential.

## **Frequently Asked Questions**

### **What is the difference between ProfilePage and Person schema?**

ProfilePage schema describes the web page containing a profile. Person schema describes the individual featured on that page. Both can work together through the mainEntity property.

### **Can I add ProfilePage schema to WordPress?**

Yes. You can implement ProfilePage schema through a compatible SEO plugin, custom structured data functionality or your author page template. Check existing markup before adding another implementation.

### **Can an author archive include recent blog posts?**

Yes. Keep the writer’s identity and biography prominent. A list of recent articles can help readers explore the profile and discover related content.

### **Should dateModified change every time an author publishes?**

Reserve it for meaningful profile edits, such as a revised biography, updated qualifications or a new professional role. A new article appearing automatically in the recent posts section doesn’t necessarily change the profile information.

### **Does ProfilePage schema improve Google rankings?**

ProfilePage schema helps Google understand the identity associated with a profile. However, implementing it doesn't guarantee higher rankings or better search results.

### **How do I validate ProfilePage structured data?**

Check your JSON-LD using the [Schema Markup Validator](https://seoschemamarkup.com/schema-markup-validator/) and inspect the published biography using Google’s [Rich Results Test](https://search.google.com/test/rich-results).

Then follow the author byline yourself to confirm that readers reach the correct profile.

## **Final Thoughts**

Implementing ProfilePage schema gives website owners a structured way to connect authors, professional biographies, and published articles.

Start with an accurate author profile, maintain consistent entity identifiers and connect each article to its respective author. Regularly review your structured data whenever an author’s professional information changes.

Whether you manage a personal blog, business website, or multi-author publication, accurate author information makes it easier for readers and search engines to understand who is behind your content.

Use our **free Schema Markup Validator** to check your structured data and identify potential implementation issues before publishing.
