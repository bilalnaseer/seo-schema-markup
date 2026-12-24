---
title: How to Fix Missing Field “ratingCount” or “reviewCount” in AggregateRating Schema
slug: fix-missing-ratingcount-reviewcount
focus_keyword: Missing ratingCount or reviewCount
description: Fix missing ratingCount or reviewCount errors in AggregateRating schema with working JSON-LD examples, WordPress and Shopify fixes, and validation steps.
date: 2026-12-24
updated: 2026-12-24
author: seoschemamarkup-admin
author_url: https://seoschemamarkup.com
image: /assets/img/blog/fix-missing-ratingcount-reviewcount.jpeg
tags:
  - Missing ratingCount or reviewCount
rating_value: 5
rating_count: 298
best_rating: 5
internal_links_nofollow: false
---

You open Google Search Console and discover that several product pages have structured data errors. Your customers can see product ratings, your reviews are genuine, and everything appears to work correctly on your website. So why is Google reporting a missing ratingCount or reviewCount?

The problem usually lies in your website's structured data. Google can identify your average rating, but it cannot determine how many ratings or reviews support that score.

Fortunately, this is often straightforward to resolve once you identify where the incomplete markup originates.

**To fix a missing ratingCount or reviewCount error, add at least one of these properties inside your AggregateRating object using genuine rating or review data. Ensure the information matches your visible page content, test the updated markup, and request validation through Google Search Console.**

This guide explains how to identify the problem, correct your JSON-LD code, and prevent the error from returning.

## **What Does the Missing ratingCount or reviewCount Error Mean?**

When a website displays an average product rating of 4.8 out of 5, Google needs additional information to understand how that score was calculated.

For example, a product with a 4.8-star rating based on 250 customer ratings provides different information from a product with the same score based on five ratings.

The following properties help communicate that information.

- **ratingValue** represents the average rating.
- **ratingCount** represents the total number of ratings submitted.
- **reviewCount** represents the total number of people who submitted reviews.
- **bestRating** identifies the highest possible rating.
- **worstRating** identifies the lowest possible rating.

According to [Google's review snippet documentation](https://developers.google.com/search/docs/appearance/structured-data/review-snippet), an AggregateRating must include at least one of ratingCount or reviewCount to meet its review snippet requirements.

If you are unfamiliar with how these properties work together, our [AggregateRating schema guide](https://seoschemamarkup.com/aggregaterating-schema/) explains the underlying structure.

## **Why Does Google Report This Structured Data Error?**

The error can appear even when your website displays customer reviews correctly. The visible review system and the structured data may retrieve information from different sources.

Common causes include:

- An SEO plugin generating incomplete structured data.
- A Shopify theme and review app producing separate Product schema objects.
- A WooCommerce integration failing to retrieve customer review counts.
- Manually added JSON-LD containing only the average rating.
- A product template generating rating markup for products without reviews.
- Cached structured data containing outdated information.
- Incorrect property names or empty values.

If hundreds of products suddenly develop the same error, investigate your shared product template or review integration first. A single correction may resolve the issue across multiple URLs.

## **ratingCount vs reviewCount — What Is the Difference?**

Although these properties are closely related, they measure different customer interactions.

| **Feature** | **ratingCount** | **reviewCount** |
| Represents | Total submitted ratings | Total submitted reviews |
| Includes star-only ratings | Yes | Generally no |
| Requires an accompanying star rating | Yes | No |
| Example value | 250 | 180 |
| Accepted by Google | Yes | Yes |

Imagine an online store selling wireless headphones. A total of 250 customers have submitted star ratings, while 180 of those customers have also written reviews.

The appropriate structured data would contain:

- ratingValue — 4.8
- ratingCount — 250
- reviewCount — 180

Both properties can appear together when accurate data is available. Avoid automatically assigning identical values unless your review system confirms both counts are genuinely equal.

## **Incorrect vs Correct AggregateRating JSON-LD Example**

One of the easiest ways to understand this error is to compare incomplete markup with a corrected version.

### **Incorrect JSON-LD Example**

The following example contains an average rating but provides no information about the number of ratings or reviews.

{

  "@context": "https://schema.org",

  "@type": "Product",

  "name": "Wireless Bluetooth Headphones",

  "aggregateRating": {

    "@type": "AggregateRating",

    "ratingValue": 4.8,

    "bestRating": 5,

    "worstRating": 1

  }

}

The JSON syntax is valid. However, the AggregateRating object is missing a count property required for Google's review snippet eligibility.

### **Correct JSON-LD Example**

Here is the corrected version using illustrative customer rating data.

{

  "@context": "https://schema.org",

  "@type": "Product",

  "name": "Wireless Bluetooth Headphones",

  "aggregateRating": {

    "@type": "AggregateRating",

    "ratingValue": 4.8,

    "ratingCount": 250,

    "reviewCount": 180,

    "bestRating": 5,

    "worstRating": 1

  }

}

The corrected markup communicates the average rating, the rating scale, and the number of customer submissions.

Replace these example values with genuine information from your website before implementation.

You can also use our [Product Schema Generator](https://seoschemamarkup.com/product-schema-generator/) to create a starting JSON-LD structure and compare it with your existing implementation.

## **How to Fix Missing ratingCount or reviewCount in WordPress**

WordPress and WooCommerce websites frequently generate structured data through a combination of plugins, themes, and custom development.

Follow these steps to locate the source of the error.

### **Step 1. Identify the Existing Schema**

Open an affected product page, right-click, and select **View Page Source**.

Search for the following terms:

- aggregateRating
- ratingValue
- ratingCount
- reviewCount

If your reviews load through JavaScript, also inspect the rendered HTML using browser developer tools.

### **Step 2. Check Your Review Data**

Open the affected product in WooCommerce and confirm that its published reviews and ratings match the information customers see.

Check whether your review plugin stores its data separately from WooCommerce's native review system.

### **Step 3. Identify Conflicting Schema Sources**

Review your SEO plugin, WooCommerce settings, active theme, and third-party review integrations.

You may discover that one integration generates complete Product schema while another creates an incomplete version.

Correct the incomplete source or consolidate the overlapping implementation.

Our detailed [WooCommerce Product Schema guide](https://seoschemamarkup.com/blog/woocommerce-product-schema/) explains how product markup is generated and where implementation issues can occur.

### **Step 4. Clear Your Website Cache**

After making corrections, clear your WordPress cache, server cache, and CDN cache where applicable. Recheck the public product page to confirm that visitors and search engines receive the updated markup.

## **How to Fix AggregateRating Errors in Shopify**

Shopify stores often display customer reviews through third-party applications. Problems can occur when the review app and product theme generate structured data independently.

For example, a review widget might display 126 customer ratings while the theme's JSON-LD contains an average score without a corresponding count.

To troubleshoot the problem:

1. Open an affected Shopify product page.
2. Check the existing Product structured data.
3. Identify whether your theme or review app generates AggregateRating.
4. Confirm that the correct rating count is available through the integration.
5. Update the markup to retrieve current rating data dynamically.
6. Test products with reviews and products without reviews separately.

You can use our [Shopify Product Schema Generator](https://seoschemamarkup.com/shopify-product-schema-generator/) to compare the expected structure with your store's existing markup.

Avoid hardcoding customer review counts into a shared Shopify template. Every product should display its own accurate rating information.

## **What If a Product Has No Customer Reviews?**

This is particularly important for newly launched products and online stores regularly adding new inventory.

If a product has never received a customer rating, avoid generating an AggregateRating object containing fabricated values or an artificial five-star score.

Instead, omit the aggregateRating property until genuine rating data becomes available.

Your product can still contain other relevant structured data, including:

- Product name
- Product description
- Brand
- Product image
- SKU
- Price
- Availability
- Offers

A useful implementation rule is to generate AggregateRating only when a valid average rating and a genuine positive rating or review count are available.

## **How to Validate the Fix in Google Search Console**

After correcting your structured data, verify that Google can access and interpret the updated information.

### **1. Check Your JSON-LD**

Use our free [Schema Markup Validator](https://seoschemamarkup.com/schema-markup-validator/) to inspect your JSON-LD and identify structural problems.

### **2. Run Google's Rich Results Test**

Visit the [Google Rich Results Test](https://search.google.com/test/rich-results) and enter your affected product URL.

Expand the detected structured data items and confirm that the missing count error has disappeared from every relevant Product or Review snippet item.

### **3. Request Validation**

Open Google Search Console and follow these steps:

1. Select your website property.
2. Open the affected Review snippets or Product snippets report.
3. Select the relevant error.
4. Review the affected URLs.
5. Click **Validate Fix** once the issue has been corrected across the affected pages.

Google may take several days or longer to recrawl and validate the updated URLs.

## **Why Does the Error Keep Coming Back?**

If the error returns after successful validation, your website may still generate incomplete markup under certain conditions.

The following checklist can help identify the underlying problem.

| **Situation** | **Recommended solution** |
| New products trigger errors | Add conditional rating markup |
| Review counts remain outdated | Check data synchronization and caching |
| Multiple Product objects appear | Investigate overlapping schema implementations |
| Errors return after theme updates | Review template customizations |
| Only certain products fail | Inspect individual product review data |
| Live tests pass but GSC shows errors | Check Google's last crawl date |

Testing several product types is especially useful when diagnosing recurring ecommerce structured data errors.

## **Frequently Asked Questions**

### **Is ratingCount required if reviewCount is already present?**

No. Google requires at least one of these properties for AggregateRating. You may include both when accurate information is available.

### **Can ratingCount and reviewCount have different values?**

Yes. Customers can submit star ratings without writing reviews. A product may have 500 ratings and only 320 written reviews.

### **Can I use zero as my ratingCount?**

If a product has no genuine ratings, omit the AggregateRating object until meaningful rating data exists. Adding zero simply to satisfy a validation requirement is a poor implementation practice.

### **Does missing ratingCount affect Google rankings?**

There is no established direct ranking penalty associated with this specific error. However, incomplete structured data can prevent affected items from qualifying for review rich results.

### **Can I manually add ratingCount to my website?**

Yes, provided the value is accurate and maintained. Dynamic implementation is preferable for ecommerce websites because customer ratings change over time.

### **Will fixing this error make Google display review stars?**

Fixing the error can restore eligibility for review rich results when all other requirements are satisfied. Google ultimately determines whether review stars appear in search results.

## **Final Thoughts**

Fixing a missing ratingCount or reviewCount error starts with understanding how your website collects and publishes customer feedback.

Check the source of your structured data, connect it to genuine customer ratings, and ensure that products without reviews are handled correctly.

Before deploying changes across your entire website, test one product with ratings, one with written reviews, and one without customer feedback. This simple testing process can help prevent recurring structured data errors across your product catalog.
