Users
Users (1)

↓

Addresses (Many)

Foreign Key

Addresses.user_id
Users (1)

↓

Orders (Many)

Foreign Key

Orders.user_id
Users (1)

↓

Reviews (Many)

Foreign Key

Reviews.user_id
Users (1)

↓

Wishlist (Many)

Foreign Key

Wishlists.user_id
Users (1)

↓

Cart (1)

Foreign Key

Carts.user_id
Users (1)

↓

Wallet (1)

Foreign Key

Wallets.user_id
Users (1)

↓

Notifications (Many)

Foreign Key

Notifications.user_id
Users (1)

↓

Feedback (Many)

Foreign Key

Feedback.user_id
Categories
Categories (1)

↓

Products (Many)

Products.category_id
Brands
Brands (1)

↓

Products (Many)

Products.brand_id
Recipes
Recipes (1)

↓

Recipe Aliases (Many)

RecipeAliases.recipe_id
Recipes (1)

↓

Recipe Ingredients (Many)

RecipeIngredients.recipe_id
Recipes (1)

↓

Recipe Videos (Many)

RecipeVideos.recipe_id
Products
Products (1)

↓

Recipe Ingredients (Many)

RecipeIngredients.product_id
Products (1)

↓

Reviews (Many)

Reviews.product_id
Products (1)

↓

Cart Items (Many)

CartItems.product_id
Products (1)

↓

Wishlist (Many)

Wishlists.product_id
Products (1)

↓

Order Items (Many)

OrderItems.product_id
Recipe Ingredients
Recipe Ingredients (1)

↓

Ingredient Alternatives (Many)

IngredientAlternatives.recipe_ingredient_id
Cart
Cart (1)

↓

Cart Items (Many)

CartItems.cart_id
Orders
Orders (1)

↓

Order Items (Many)

OrderItems.order_id
Orders (1)

↓

Payments (1)

Payments.order_id
Coupons
Coupons (1)

↓

Orders (Many)

Orders.coupon_id
Addresses
Addresses (1)

↓

Orders (Many)

Orders.address_id
Referrals
Users (1)

↓

Referrals (Many)

Referrals.referrer_id
Users (1)

↓

Referrals (Many)

Referrals.referred_user_id
Search History
Users (1)

↓

Search History (Many)
Recently Viewed
Users (1)

↓

Recently Viewed (Many)
Products (1)

↓

Recently Viewed (Many)
OTP
Users (1)

↓

OTP Verification (Many)