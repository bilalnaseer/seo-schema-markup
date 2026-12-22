---
title: Why Is My Schema Markup Not Showing in Google Search? 10 Fixes
slug: schema-markup-not-showing-in-google
focus_keyword: Schema markup not showing in Google
description: Schema markup not showing in Google Search? Discover 10 common reasons why rich results are missing and learn how to fix structured data issues step by step.
date: 2026-12-22
updated: 2026-12-22
author: seoschemamarkup-admin
author_url: https://seoschemamarkup.com
image: /assets/img/blog/schema-markup-not-showing-in-google.jpeg
tags:
  - Schema markup not showing in Google
rating_value: 5
rating_count: 377
best_rating: 5
internal_links_nofollow: false
---

You've added schema markup to your website, tested your structured data, and received a green checkmark. Everything looks correct. But when you search for your website on Google, your star ratings, product prices, event details, or other rich results don't appear.

Sound familiar?

This is a common problem for website owners, SEO professionals, e-commerce businesses, and WordPress developers.

**Schema markup may not appear in Google Search because of indexing delays, unsupported schema types, missing required properties, structured data policy violations, or differences between your visible content and JSON-LD code.**

Even correctly implemented schema markup does not guarantee rich results. Google determines when and where enhanced search listings are appropriate.

In this guide, you'll learn how to diagnose the problem, identify what's preventing your rich results from appearing, and fix the most common structured data issues.

## **Why Is My Schema Markup Not Showing in Google?**

Before making changes to your website, use this troubleshooting table to identify the most likely cause.

| **Problem** | **Recommended Fix** |
| Schema is valid, but rich results are missing | Check Google rich result eligibility |
| Recently added structured data | Request recrawling through Search Console |
| Missing required properties | Complete the required schema fields |
| Google cannot detect JSON-LD | Inspect the rendered HTML |
| Review stars are missing | Check Google's review policies |
| Multiple conflicting schema blocks | Remove conflicting markup |
| Page is not indexed | Resolve indexing issues |
| Incorrect schema type | Select a supported schema type |
| Structured data differs from page content | Update the markup to match |
| Rich results suddenly disappeared | Check manual actions and eligibility changes |

You can start by using our free [Schema Markup Validator](https://seoschemamarkup.com/schema-markup-validator/) to identify potential problems with your existing structured data.

## **1. Your Schema Type Doesn't Support Google Rich Results**

One of the most common mistakes is assuming that every Schema.org type produces an enhanced Google search listing.

Schema.org provides a large vocabulary for describing businesses, products, people, services, organizations, and other entities. Google supports a smaller selection of structured data features.

For example, a website can correctly implement Service schema without receiving a dedicated service rich result.

### **Which Schema Types Can Generate Google Rich Results?**

| **Schema Type** | **Potential Search Appearance** |
| Product | Pricing, availability and ratings |
| Recipe | Cooking time, images and ratings |
| Event | Event dates and locations |
| JobPosting | Job information |
| Review | Eligible review stars |
| VideoObject | Video information |
| BreadcrumbList | Breadcrumb navigation |
| Service | No dedicated service rich result |
| Person | No general-purpose person rich result |

Google maintains an official [search gallery](https://developers.google.com/search/docs/appearance/structured-data/search-gallery) showing the structured data features it supports. [developers.google.com](https://developers.google.com/search/docs/appearance/structured-data/search-gallery)

### **How to Fix It**

- Identify the primary purpose of your page.
- Check whether Google supports the expected search feature.
- Choose the most specific and accurate schema type.
- Review the eligibility requirements for that feature.

If you're unsure which markup to implement, explore our guide to the [different types of schema markup](https://seoschemamarkup.com/types-of-schema-markup/).

## **2. Google Hasn't Recrawled Your Website Yet**

Adding structured data to a website does not immediately update Google's search results.

Google needs to discover your changes, crawl the page, process its content, and update its index.

For example, imagine an online clothing store in New York adds Product schema to 500 product pages. Although the structured data is immediately available on the website, Google may still have older versions of those pages in its index.

### **How to Request Indexing After Adding Schema Markup**

1. Open Google Search Console.
2. Select your website property.
3. Navigate to URL Inspection.
4. Enter the updated page URL.
5. Click **Test Live URL**.
6. Review the detected structured data.
7. Click **Request Indexing**.

For larger websites, keep your XML sitemap updated and ensure important pages have relevant internal links.

### **How Long Does Schema Markup Take to Show in Google?**

Google may process structured data changes within a few days or several weeks. There is no guaranteed timeframe, and rich results may remain unavailable even after Google recrawls the page.

Avoid repeatedly changing valid schema simply because an enhanced result hasn't appeared yet.

## **3. Your Structured Data Is Missing Required Properties**

Google has specific requirements for each supported rich result.

Your JSON-LD code may be syntactically correct while missing properties necessary for a particular Google feature.

For example, consider this incomplete Product schema.

{

  "@context": "https://schema.org",

  "@type": "Product",

  "name": "Wireless Bluetooth Headphones"

}

The code describes a product, but it doesn't provide enough information to qualify for Google's product snippet feature.

### **Correct Product Schema Example**

{

  "@context": "https://schema.org",

  "@type": "Product",

  "name": "Wireless Bluetooth Headphones",

  "image": "https://example.com/images/headphones.jpg",

  "description": "Wireless headphones with noise cancellation.",

  "sku": "WH-1001",

  "brand": {

    "@type": "Brand",

    "name": "Example Audio"

  },

  "offers": {

    "@type": "Offer",

    "url": "https://example.com/headphones",

    "priceCurrency": "USD",

    "price": "89.99",

    "availability": "https://schema.org/InStock",

    "itemCondition": "https://schema.org/NewCondition"

  }

}

This example includes product information, pricing, currency, and availability. Replace the sample information with accurate details from your product page.

You can generate your own markup using our free [Product Schema Generator](https://seoschemamarkup.com/product-schema-generator/).

### **Required vs. Recommended Properties**

| **Property Classification** | **Impact** |
| Required | Missing properties can prevent eligibility |
| Recommended | Additional information can improve completeness |
| Optional | Provides additional context where relevant |

Always prioritize critical errors before addressing non-critical warnings.

## **4. Your Schema Markup Doesn't Match the Visible Content**

Google expects structured data to accurately represent what visitors can see on the page.

Suppose a Dallas-based furniture store displays a sofa for $799 on its website, but its structured data lists the price as $599.

This inconsistency can create problems with product search features.

Other common examples include the following.

- Schema displays an outdated product price.
- Structured data contains fabricated customer reviews.
- An event date has changed without updating the markup.
- A product is marked as available when it is sold out.
- Business information differs from the details on the website.
- Schema describes content that visitors cannot access.

### **How to Fix It**

Compare your JSON-LD code with your actual webpage content.

For e-commerce websites, dynamically generated structured data can help keep prices, availability, and product information synchronized.

Shopify store owners can use our [Shopify Product Schema Generator](https://seoschemamarkup.com/shopify-product-schema-generator/) to create accurate product markup.

## **5. Duplicate or Conflicting Schema Markup**

WordPress and Shopify websites frequently generate structured data from multiple sources.

A single webpage might receive markup from several different tools.

- Yoast SEO
- Rank Math
- WooCommerce
- WordPress themes
- Shopify themes
- Customer review applications
- Custom JSON-LD scripts
- Google Tag Manager

Multiple schema blocks are perfectly acceptable when they describe different entities or provide consistent information.

Problems arise when several implementations describe the same entity with conflicting details.

### **Example of Conflicting Schema**

| **Schema Source** | **Product Price** |
| Shopify theme | $99.99 |
| SEO application | $89.99 |
| Custom JSON-LD | $119.99 |
| Actual product page | $99.99 |

### **How to Fix It**

1. Open your webpage in Google Chrome.
2. Right-click and select **View Page Source**.
3. Search for application/ld+json.
4. Identify repeated entities.
5. Compare their properties.
6. Remove unnecessary or conflicting implementations.
7. Test the updated page again.

If your website uses WordPress, review our [WordPress schema markup guide](https://seoschemamarkup.com/wordpress-schema-markup/) before disabling any existing structured data features.

## **6. Google Cannot Access Your Structured Data**

Your schema might appear correctly in your browser while remaining unavailable to Google.

This can happen when structured data depends on JavaScript, blocked resources, or website functionality that requires user interaction.

### **Common Technical Issues**

- JavaScript rendering errors
- Incorrect robots.txt configurations
- Noindex directives
- Password-protected pages
- Blocked JavaScript resources
- Server errors
- Incorrect canonical URLs
- Schema loaded only after user interaction

### **How to Check Whether Google Can See Your Schema**

Open Google Search Console and inspect the affected URL.

Run the live test, open the tested page information, and examine the rendered HTML. Search for the JSON-LD properties you expect Google to detect.

Compare the live test with the indexed version of the page.

Google's URL Inspection tool provides information about both versions, helping you identify whether Google has processed your latest changes. 

If your structured data appears in the live test but is missing from the indexed version, Google may still need to recrawl the page.

## **7. Your Review Schema Violates Google's Guidelines**

Have you added five-star reviews to your business website but still cannot see review stars in Google Search?

This is particularly common among local businesses in the United States, including HVAC companies, roofing contractors, dentists, law firms, and plumbing businesses.

Google restricts self-serving reviews for LocalBusiness and Organization markup.

For example, a Chicago HVAC company generally cannot qualify for organic review stars by publishing customer testimonials about its own business on its homepage and marking them up with AggregateRating schema.

This restriction also applies when those reviews are displayed through third-party widgets controlled by the business. 

### **How to Fix It**

- Use genuine customer reviews.
- Follow Google's supported review categories.
- Ensure ratings accurately represent visible reviews.
- Avoid assigning fabricated rating values.
- Never misclassify a business as a product to obtain review stars.

Read our detailed [AggregateRating schema guide](https://seoschemamarkup.com/aggregaterating-schema/) to understand how rating markup works and when it may qualify for rich results.

## **8. Your Page Has Indexing or Canonical Issues**

A webpage generally needs to be indexed before it can appear as an organic Google search result.

If Google selects a different canonical URL, the structured data on your preferred page may not be reflected in the search listing you expect.

### **Common Indexing Problems**

| **Google Search Console Status** | **Recommended Action** |
| Crawled – currently not indexed | Review content quality and duplication |
| Discovered – currently not indexed | Improve page discovery and internal linking |
| Excluded by noindex tag | Remove unintended noindex directives |
| Blocked by robots.txt | Review crawling restrictions |
| Duplicate without user-selected canonical | Check duplicate URLs and canonical signals |
| Page with redirect | Inspect the final destination URL |

For example, an e-commerce website might have several URLs for the same product.

https://example.com/product/shoes/

https://example.com/product/shoes/?color=black

https://example.com/product/shoes/?size=10

If Google selects the first URL as canonical, make sure that version contains accurate structured data.

Always inspect Google's selected canonical URL before modifying your schema implementation.

## **9. Your Website Has a Structured Data Manual Action**

Google may issue a manual action when structured data violates its policies.

Common causes include misleading information, irrelevant markup, fabricated ratings, and attempts to manipulate search appearance.

A structured data manual action can affect eligibility for rich results even when the underlying JSON-LD code passes validation.

### **How to Check for a Structured Data Manual Action**

1. Log in to Google Search Console.
2. Select the correct website property.
3. Open **Security & Manual Actions**.
4. Select **Manual Actions**.
5. Review any reported issues.

If you find a structured data manual action, correct the violations across all affected pages and submit a reconsideration request when appropriate.

A missing rich result alone does not mean your website has received a penalty.

## **10. Google Chooses Not to Display Rich Results**

Sometimes, you've implemented everything correctly.

Your structured data is valid, your webpage is indexed, all required properties are present, and your website complies with Google's guidelines.

Yet your rich results still don't appear.

Google can display different search features depending on several factors.

- Search query
- User location
- Device type
- Search intent
- Relevance of the enhanced result
- Available search features
- Page content and quality

For example, someone searching for “buy wireless headphones under $100” may encounter different product features than someone searching for “how wireless headphones work.”

Google determines which presentation is most useful for each search.

### **What Can You Do?**

Focus on improving the overall quality and usefulness of your webpage.

Provide original information, accurate product details, relevant images, clear headings, and helpful answers.

Learn more about [how to boost SEO using schema markup](https://seoschemamarkup.com/blog/how-to-boost-seo-using-schema/) as part of a broader search optimization strategy.

## **Why Does My Schema Pass Validation but Fail to Show Rich Results?**

Passing validation confirms that your structured data meets the checks performed by a particular testing tool.

However, Google evaluates additional factors before displaying enhanced search results.

There are three different stages to consider.

| **Stage** | **What It Means** |
| Schema validation | The markup follows the relevant vocabulary and syntax |
| Rich result eligibility | The page meets requirements for a supported Google feature |
| Rich result appearance | Google chooses to display that feature for a search |

A page can successfully pass the first two stages without reaching the third.

For example, a valid Service schema implementation may pass a Schema.org vocabulary check while Google's Rich Results Test detects no supported rich result items.

That's why understanding [what JSON-LD is and how it works](https://seoschemamarkup.com/json-ld/) is helpful when diagnosing structured data problems.

## **How to Check If Your Schema Markup Is Working**

Use the following tools together to identify different types of structured data problems.

| **Testing Tool** | **Best Used For** |
| [SEO Schema Markup Validator](https://seoschemamarkup.com/schema-markup-validator/) | Checking structured data implementation |
| [Google Rich Results Test](https://search.google.com/test/rich-results) | Checking supported Google rich result eligibility |
| [Schema.org Validator](https://validator.schema.org/) | Checking Schema.org vocabulary and markup |
| [Google Search Console](https://search.google.com/search-console/) | Monitoring indexing and search performance |

### **Step 1. Validate Your Structured Data**

Check your JSON-LD for syntax errors, missing properties, and incorrect values.

### **Step 2. Test Google Rich Result Eligibility**

Run your published URL through Google's Rich Results Test and review detected items.

### **Step 3. Inspect the Indexed Page**

Compare Google's indexed version with your current live webpage.

### **Step 4. Monitor Search Performance**

Open the Performance report in Google Search Console and review available Search Appearance filters.

Compare clicks, impressions, and CTR before and after implementation.

Our guide on [how to measure the impact of schema markup on rankings](https://seoschemamarkup.com/blog/how-to-measure-impact-of-schema-on-rankings/) explains how to evaluate your results.

## **Schema Markup Troubleshooting Checklist**

Before making further changes, complete this checklist.

- ✅ Your webpage is accessible to Googlebot.
- ✅ Your preferred URL is indexed.
- ✅ The correct canonical URL is selected.
- ✅ Your JSON-LD contains valid syntax.
- ✅ Your schema type supports the expected search feature.
- ✅ All required properties are present.
- ✅ Structured data matches visible page content.
- ✅ Conflicting schema implementations have been resolved.
- ✅ Your markup follows Google's structured data policies.
- ✅ Google has recrawled your updated webpage.
- ✅ No structured data manual actions are present.

If all these checks pass, continue monitoring your search performance instead of repeatedly adding more schema.

## **Frequently Asked Questions**

### **Why is my schema markup not showing in Google even though it is valid?**

Valid schema markup makes a page eligible for supported search features when other requirements are met. Google may still choose not to display rich results based on relevance, search intent, indexing status, and structured data policies.

### **How long does it take for Google to recognize schema markup?**

Google may recognize updated structured data within a few days or several weeks, depending on crawling and indexing frequency. There is no guaranteed processing time.

### **Why does Google Rich Results Test say no items detected?**

Google may not detect any supported rich result types on the page. Other possible causes include JavaScript rendering problems, missing structured data, or inaccessible page resources.

### **Can duplicate schema markup affect SEO?**

Duplicate schema markup can create problems when different implementations provide conflicting information about the same entity. Multiple accurate and complementary schema types can coexist on a single webpage.

### **Why are my Google review stars not showing?**

Missing review stars may result from unsupported review categories, self-serving review restrictions, missing rating properties, or Google's decision not to display review snippets for a particular search.

### **Does schema markup directly improve Google rankings?**

Schema markup helps search engines interpret webpage content and can enable enhanced search features. Adding structured data alone does not guarantee higher organic rankings.

### **Can I use multiple schema types on one page?**

Yes. A single webpage can contain several relevant schema types, such as Article, Organization, Person, and BreadcrumbList. Each should accurately describe the entities represented on the page.

### **Should I remove schema markup if rich results are not showing?**

Generally, no. Keep accurate, relevant structured data in place. Remove or correct markup when it is misleading, conflicting, outdated, or inconsistent with the page content.

## **Final Thoughts**

When schema markup isn't showing in Google Search, the first step is identifying whether you're dealing with a validation problem, an indexing issue, a policy restriction, or Google's decision about search appearance.

Start by checking your existing structured data, confirming that Google can access your webpage, and reviewing the eligibility requirements for your selected schema type.

Once you've resolved these issues, monitor your results through Google Search Console.

**Ready to check your structured data?**

Use our free [Schema Markup Validator](https://seoschemamarkup.com/schema-markup-validator/) to identify potential errors or explore our [free schema markup generators](https://seoschemamarkup.com/) to create accurate JSON-LD for your website.
