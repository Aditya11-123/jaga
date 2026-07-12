# JAGA Database Design

## 1. Users
     
        id
        full_name
        email
        phone
        password_hash
        profile_photo
        gender
        dob
        role
        status
        is_email_verified
        is_phone_verified
        last_login
        created_at
        updated_at

## 2. Addresses
     
        id
        user_id
        address_type
        house_no
        street
        landmark
        city
        district
        state
        country
        pincode
        latitude
        longitude
        is_default
        created_at
        updated_at
## 3. Categories
     
        id
        name
        slug
        description
        image
        icon
        display_order
        is_active
        created_at
        updated_at

## 4. Brands

        id
        name
        logo
        description
        website
        is_active
        created_at
        updated_at

## 5. Products
    
        id
        category_id
        brand_id
        name
        slug
        description
        price
        discount_price
        discount_percentage
        stock_quantity
        unit
        weight
        images
        thumbnail
        rating
        review_count
        nutrition
        ingredients
        allergens
        is_veg
        is_featured
        is_trending
        is_available
        created_at
        updated_at
## 6. Recipes

        id
        name
        slug
        description
        thumbnail
        video_url
        difficulty
        cooking_time
        preparation_time
        servings
        calories
        rating
        review_count
        language
        is_featured
        created_at
        updated_at

## 7. Recipe Aliases

        id
        recipe_id
        alias_name
        language
        created_at

## 8. Recipe Ingredients

        id
        recipe_id
        product_id
        quantity
        unit
        ingredient_type
        is_optional
        created_at

        (Required,Optional,Garnish)

## 9. Ingredient Alternatives

        id
        recipe_ingredient_id
        alternative_product_id
        reason
        created_at

## 10. Recipe Videos

        id
        recipe_id
        title
        video_url
        thumbnail
        duration
        language
        created_at

## 11. Carts

        id
        user_id
        total_amount
        created_at
        updated_at

## 12. Cart Items

        id
        cart_id
        product_id
        quantity
        price
        subtotal
        created_at

## 13. Wishlists

        id
        user_id
        product_id
        created_at

## 14. Orders

        id
        user_id
        address_id
        coupon_id
        payment_id
        order_status
        delivery_charge
        subtotal
        total_amount
        estimated_delivery
        placed_at
        delivered_at
        created_at
        updated_at

## 15. Order Items

        id
        order_id
        product_id
        quantity
        price
        subtotal
        created_at

## 16. Payments

        id
        order_id
        payment_method
        transaction_id
        payment_status
        paid_at
        created_at

## 17. Reviews

        id
        user_id
        product_id
        rating
        review
        images
        created_at
        updated_at

## 18. Feedback

        id
        user_id
        product_quality
        delivery_experience
        packaging
        app_experience
        suggestion
        created_at

## 19. Notifications

        id
        user_id
        title
        message
        type
        is_read
        created_at

## 20. Coupons

        id
        code
        title
        description
        discount_type
        discount_value
        minimum_order
        expiry_date
        usage_limit
        is_active
        created_at

## 21. Wallets

        id
        user_id
        balance
        cashback
        referral_bonus
        updated_at

## 22. Referrals

        id
        referrer_id
        referred_user_id
        reward_amount
        status
        created_at

## 23. Offers

        id
        title
        description
        banner
        discount
        start_date
        end_date
        is_active
        created_at

## 24. Banners

        id
        title
        image
        redirect_url
        display_order
        is_active
        created_at

Search History

    id
    user_id
    search_text
    created_at

Recently Viewed

    id
    user_id
    product_id
    viewed_at

Delivery Partners (Future)

    id
    name
    phone
    vehicle_type
    status
    current_location
    created_at

otp verification
   
    id
    user_id
    otp
    expires_at
    is_used
    created_at

App Settings (Admin)
  
    id
    setting_key
    setting_value
    updated_at