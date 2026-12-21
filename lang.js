/* Smart Tech Zone — কাস্টমার সাইটের ভাষা বাটন (EN / বাংলা)।
   যেকোনো পেজে এই ফাইল লোড হলে হেডারে বাটন বসে; পছন্দ localStorage-এ থাকে। অনুবাদ না থাকা লেখা যেমন আছে তেমনই থাকে।
   নতুন লেখা যোগ করতে নিচের তালিকায় [English, বাংলা] জোড়া বসান (আসল পেজে যে ভাষায় লেখা সেই বানান হুবহু দিন)। */
(function () {
  if (window.STZ_LANG) return;
/* [English, বাংলা] — আসল সাইটে যে ভাষায় লেখা আছে সেই বানান হুবহু রাখা হয়েছে (বাংলা অংশ ১০ অক্ষরের বেশি হলে টুকরো হিসেবেও মেলানো হয়, ছোটগুলো শুধু পুরো লেখা মিললে) */
/* [English, বাংলা] — আসল সাইটে যে ভাষায় লেখা আছে সেই বানান হুবহু রাখা হয়েছে (বাংলা অংশ ১০ অক্ষরের বেশি হলে টুকরো হিসেবেও মেলানো হয়, ছোটগুলো শুধু পুরো লেখা মিললে) */
/* [English, বাংলা] — আসল সাইটে যে ভাষায় লেখা আছে সেই বানান হুবহু রাখা হয়েছে (বাংলা অংশ ১০ অক্ষরের বেশি হলে টুকরো হিসেবেও মেলানো হয়, ছোটগুলো শুধু পুরো লেখা মিললে) */
var P = [
/* ---- হেডার, মেনু, হোম ---- */
["Become a Seller","বিক্রেতা হোন"],
["Search","সার্চ"],
["Search for parts...","পার্টস খুঁজুন..."],
["Login","লগইন"],
["Log in","লগইন"],
["All Categories","সব ক্যাটাগরি"],
["Categories","ক্যাটাগরি"],
["Product categories","প্রোডাক্ট ক্যাটাগরি"],
["Category menu","ক্যাটাগরি মেনু"],
["Account and help","অ্যাকাউন্ট ও সহায়তা"],
["Quick navigation","দ্রুত নেভিগেশন"],
["Close","বন্ধ করুন"],
["Register","রেজিস্টার"],
["Sign in","সাইন ইন"],
["Track Order","অর্ডার ট্র্যাক"],
["Help Center","হেল্প সেন্টার"],
["Returns","রিটার্ন"],
["WhatsApp","WhatsApp"],
["Follow Us","আমাদের ফলো করুন"],
["Popular Products","জনপ্রিয় প্রোডাক্ট"],
["Load More","আরও দেখুন"],
["Shop by Brand","ব্র্যান্ড অনুযায়ী কিনুন"],
["Choose your phone's Brand","আপনার ফোনের Brand বেছে নিন"],
["Select the parts you need","যেই পার্টস দরকার সেটা বেছে নিন"],
["Launch Offer: 20-40% off on selected categories","লঞ্চ অফার — নির্বাচিত ক্যাটাগরিতে ২০-৪০% ছাড়"],
["40% off on Outside Key (except Pixel), Sim Tray and Power Volume Flex • 20% off on all Body Housing Backshell","Outside Key (Pixel বাদে), Sim Tray ও Power Volume Flex-এ ৪০% ছাড় • সকল Body Housing Backshell-এ ২০% ছাড়"],
["Welcome to Smart Tech Zone","স্মার্ট টেক জোন-এ স্বাগতম"],
["Mobile parts with video-proof delivery","ভিডিও প্রুফ ডেলিভারিসহ মোবাইল পার্টস"],
["Home","হোম"],
["Track","ট্র্যাক"],
["Cart","কার্ট"],
["Account","অ্যাকাউন্ট"],
["Customer Care","কাস্টমার কেয়ার"],
["How to Order","কীভাবে অর্ডার করবেন"],
["Returns & Refunds","রিটার্ন ও রিফান্ড"],
["Contact Us","যোগাযোগ করুন"],
["Terms & Conditions","শর্তাবলি"],
["About Us","আমাদের সম্পর্কে"],
["Why Choose Us","কেন আমাদের বেছে নেবেন"],
["Contact","যোগাযোগ"],
["Payment Methods","পেমেন্ট পদ্ধতি"],
["Cash on Delivery","ক্যাশ অন ডেলিভারি"],
["bKash","bKash"],
["© 2026 Smart Tech Zone. All rights reserved.","© ২০২৬ Smart Tech Zone। সর্বস্বত্ব সংরক্ষিত।"],
["Verified Business — Smart Tech Zone, Trade License No. TRAD/DNCC/030240/2025, Approved by Dhaka North City Corporation","ভেরিফায়েড ব্যবসা — Smart Tech Zone, ট্রেড লাইসেন্স নং TRAD/DNCC/030240/2025, ঢাকা উত্তর সিটি কর্পোরেশন কর্তৃক অনুমোদিত"],
["Failed to load categories","ক্যাটাগরি লোড করা যায়নি"],
["Could not load categories","ক্যাটাগরি লোড করা যায়নি"],
["Could not load products.","প্রোডাক্ট লোড করা সম্ভব হয়নি।"],
["No products in the flash sale right now.","এই মুহূর্তে ফ্ল্যাশ সেলে কোনো প্রোডাক্ট নেই।"],
["No products found in this category.","এই ক্যাটাগরিতে কোনো প্রোডাক্ট পাওয়া যায়নি।"],
["To see all products in this category, click the \"View all\" link above.","এই ক্যাটাগরির সব প্রোডাক্ট দেখতে উপরের \"View all\" লিংকে ক্লিক করুন।"],
["View all products","সব প্রোডাক্ট দেখুন"],
["View all","সব দেখুন"],
["Loading...","লোড হচ্ছে..."],
["Rare Find","বিরল প্রোডাক্ট"],
["Trusted Parts & Accessories for Your Smartphone","আপনার স্মার্টফোনের জন্য বিশ্বস্ত পার্টস ও অ্যাকসেসরিজ"],
["Quality-checked mobile replacement parts and essential accessories, now at Smart Tech Zone.","মান যাচাই করা মোবাইল রিপ্লেসমেন্ট পার্টস ও প্রয়োজনীয় অ্যাকসেসরিজ, এখন Smart Tech Zone-এ।"],
["Shop Now →","এখনই কিনুন →"],
["All the Phone Parts You Need, in One Place","আপনার দরকারি সব ফোন পার্টস, এক জায়গায়"],
["Find Display, Battery, Charging Port and other mobile replacement parts for your exact model.","আপনার মডেলের ডিসপ্লে, ব্যাটারি, চার্জিং পোর্টসহ সব মোবাইল রিপ্লেসমেন্ট পার্টস খুঁজে নিন।"],
["Explore Parts →","পার্টস দেখুন →"],
["Delivery from Dhaka to All of Bangladesh","ঢাকা থেকে সারা বাংলাদেশে ডেলিভারি"],
["Wherever you are, your mobile parts and accessories will reach your doorstep.","আপনি যেখানেই থাকুন, মোবাইল পার্টস ও অ্যাকসেসরিজ পৌঁছে যাবে আপনার দরজায়।"],
["View Products →","প্রোডাক্ট দেখুন →"],
["Need Parts for Your Business? Get Wholesale Pricing","ব্যবসার জন্য পার্টস দরকার? পান হোলসেল দাম"],
["Replacement parts and accessories for mobile repair shops and businesses.","মোবাইল রিপেয়ার দোকান ও ব্যবসার জন্য রিপ্লেসমেন্ট পার্টস ও অ্যাকসেসরিজ।"],
["Wholesale Inquiry →","হোলসেল জিজ্ঞাসা →"],
["Why Smart Tech Zone?","কেন Smart Tech Zone?"],
["We focus on the right products, reliable service, and customer satisfaction — building long-term relationships.","আমরা সঠিক প্রোডাক্ট, নির্ভরযোগ্য সেবা ও কাস্টমারের সন্তুষ্টির দিকে মনোযোগ দিই — গড়ে তুলি দীর্ঘমেয়াদি সম্পর্ক।"],
["Why Choose Us →","কেন আমাদের বেছে নেবেন →"],
["Slide 1","স্লাইড ১"],["Slide 2","স্লাইড ২"],["Slide 3","স্লাইড ৩"],["Slide 4","স্লাইড ৪"],["Slide 5","স্লাইড ৫"],
["Showing:","দেখাচ্ছে:"],
["Grand Opening Offer! Sign up and get 10% off your first order! Use Code:","গ্র্যান্ড ওপেনিং অফার! সাইন আপ করলেই প্রথম অর্ডারে ১০% ছাড়! কোড:"],
["🎉 Grand Opening Offer! Sign up and get 10% off your first order! Use Code:","🎉 Grand Opening Offer! সাইন আপ করলেই প্রথম অর্ডারে ১০% ছাড়! Use Code:"],
["First order offer","প্রথম অর্ডারের অফার"],
["Wholesale","হোলসেল"],
["Wholesale Zone:","হোলসেল জোন:"],
["The verified Wholesale Zone for shopkeepers and bulk buyers is now open","দোকানদার ও বাল্ক ক্রেতাদের জন্য ভেরিফাইড হোলসেল জোন চালু হয়েছে"],
["Wholesale prices are only for verified members","হোলসেল দাম শুধু ভেরিফাইড সদস্যদের জন্য"],
["Get verified with your Trade License and NID and apply today","ট্রেড লাইসেন্স ও NID দিয়ে ভেরিফাই হয়ে আজই আবেদন করুন"],
["The Wholesale Zone cannot be entered without document verification","ডকুমেন্ট ভেরিফিকেশন ছাড়া হোলসেল জোনে প্রবেশ করা যাবে না"],
["See details","বিস্তারিত দেখুন"],
["Smart Tech Zone | Video-Proof Delivery — Mobile Parts","Smart Tech Zone | ভিডিও প্রুফ ডেলিভারি — মোবাইল পার্টস"],
/* ---- সার্চ ---- */
["Search Results","সার্চ ফলাফল"],
["Sort by:","সাজান:"],
["Most relevant","সবচেয়ে প্রাসঙ্গিক"],
["Popular","জনপ্রিয়"],
["Price: Low to High","দাম: কম থেকে বেশি"],
["Price: High to Low","দাম: বেশি থেকে কম"],
["Newest","নতুন"],
["Price ৳","দাম ৳"],
["Min","কম"],
["Max","বেশি"],
["In stock only","শুধু স্টকে আছে"],
["Apply","প্রয়োগ"],
["Clear filters","ফিল্টার মুছুন"],
["All","সব"],
["Popular searches:","জনপ্রিয় সার্চ:"],
["Type in the box above to search for something","কিছু খুঁজতে উপরের বক্সে লিখুন"],
["Try fewer words — for example \"display\" or \"battery\"","কম শব্দ লিখুন — যেমন \"display\" বা \"battery\""],
["Check the spelling (for example: samsung, redmi, iphone)","বানান ঠিক আছে কি না দেখুন (যেমন: samsung, redmi, iphone)"],
["Search by model only — for example","শুধু মডেল লিখে খুঁজুন — যেমন"],
["Change or clear the filters and look again.","ফিল্টার বদলে বা মুছে আবার দেখুন।"],
["No products match this filter","এই ফিল্টারে কোনো প্রোডাক্ট নেই"],
["If you can't find the part, let us know — we will arrange it:","পার্টসটা না পেলে আমাদের জানান — আমরা ব্যবস্থা করে দেব:"],
["Tell us on WhatsApp","WhatsApp-এ জানান"],
["Tell us in chat","চ্যাটে জানান"],
["Did you mean:","আপনি কি খুঁজছেন:"],
["Out of stock","স্টক নেই"],
["No exact match found — showing <b>similar</b> products.","হুবহু মিল পাওয়া যায়নি — <b>কাছাকাছি</b> প্রোডাক্ট দেখানো হচ্ছে।"],
["Search failed. Please try again in a moment.","সার্চ করতে সমস্যা হয়েছে। একটু পরে আবার চেষ্টা করুন।"],
/* ---- প্রোডাক্ট ---- */
["Product not found.","প্রোডাক্টটি খুঁজে পাওয়া যায়নি।"],
["Brand:","Brand:"],
["Sold by","বিক্রেতা:"],
["Quantity:","পরিমাণ:"],
["Buy Now","এখনই কিনুন"],
["Add to Cart","কার্টে যোগ করুন"],
["♡ Add to Wishlist","♡ উইশলিস্টে যোগ করুন"],
["Add to wishlist","উইশলিস্টে যোগ করুন"],
["Remove from wishlist","উইশলিস্ট থেকে সরান"],
["Added to your wishlist","উইশলিস্টে যোগ হয়েছে"],
["Removed from your wishlist","উইশলিস্ট থেকে সরানো হয়েছে"],
["Please log in to save items to your wishlist","উইশলিস্টে রাখতে আগে লগইন করুন"],
["Couldn't update your wishlist. Please try again.","উইশলিস্ট আপডেট করা যায়নি। আবার চেষ্টা করুন।"],
["Product Description","প্রোডাক্টের বিবরণ"],
["Product Highlights","প্রোডাক্ট হাইলাইটস"],
["VIEW MORE","আরও দেখুন"],
["VIEW LESS","কম দেখুন"],
["Specifications","স্পেসিফিকেশন"],
["What's in the Box","বক্সে যা থাকছে"],
["Warranty & Return","ওয়ারেন্টি ও রিটার্ন"],
["Ratings & Reviews","রেটিং ও রিভিউ"],
["Write a Review","রিভিউ লিখুন"],
["Submit Review","রিভিউ জমা দিন"],
["Questions about this product","এই প্রোডাক্ট নিয়ে প্রশ্ন"],
["Ask a Question","প্রশ্ন করুন"],
["Submit Question","প্রশ্ন জমা দিন"],
["Store","স্টোর"],
["Chat","চ্যাট"],
["💬 Chat","💬 চ্যাট করুন"],
["Confirm","নিশ্চিত করুন"],
["Product Video","প্রোডাক্ট ভিডিও"],
["Product image","প্রোডাক্ট ছবি"],
["Share","শেয়ার"],
["Share this product","প্রোডাক্টটি শেয়ার করুন"],
["Out of Stock","স্টকে নেই"],
["Easy return within 14 days of delivery","ডেলিভারির ১৪ দিনের মধ্যে সহজ রিটার্ন"],
["Return","রিটার্ন"],
["Refund","রিফান্ড"],
["Replacement","রিপ্লেসমেন্ট"],
["Refund guaranteed on an accepted return","রিটার্ন গ্রহণযোগ্য হলে রিফান্ড গ্যারান্টি"],
["Replacement guaranteed for defective or wrong items","ত্রুটিপূর্ণ বা ভুল পণ্যে রিপ্লেসমেন্ট গ্যারান্টি"],
["View the Returns & Refunds policy","রিটার্ন ও রিফান্ড পলিসি দেখুন"],
["Video-recorded packing","ভিডিও রেকর্ড প্যাকিং"],
["Select a variant","ভ্যারিয়েন্ট বাছাই করুন"],
["Phone number used when ordering (for verification)","অর্ডারের সময় ব্যবহৃত ফোন নম্বর (যাচাইয়ের জন্য)"],
["Write your opinion about the product (optional)","প্রোডাক্ট নিয়ে আপনার মতামত লিখুন (ঐচ্ছিক)"],
["Your name","আপনার নাম"],
["Write your question about this product...","প্রোডাক্টটা নিয়ে আপনার প্রশ্ন লিখুন..."],
["Only customers who ordered this product and received delivery can write a review — this keeps fake reviews out.","শুধুমাত্র যারা এই প্রোডাক্টটি অর্ডার করে ডেলিভারি পেয়েছেন, তারাই রিভিউ দিতে পারবেন — ফেক রিভিউ ঠেকাতে এই ব্যবস্থা।"],
["Only customers who ordered this product and received delivery can write a review — this keeps fake reviews out. If you have ordered, please try again after delivery.","শুধুমাত্র যারা এই প্রোডাক্টটি অর্ডার করে ডেলিভারি পেয়েছেন, তারাই রিভিউ দিতে পারবেন — ফেক রিভিউ ঠেকাতে এই ব্যবস্থা নেওয়া হয়েছে। অর্ডার করে থাকলে এবং ডেলিভারি পাওয়ার পর আবার চেষ্টা করুন।"],
["No questions yet. Be the first to ask!","এখনো কোনো প্রশ্ন নেই। প্রথম প্রশ্নটি জিজ্ঞাসা করুন!"],
["No reviews yet. Be the first to review!","এখনো কোনো রিভিউ নেই। প্রথম রিভিউ দিন!"],
["Not answered yet","এখনো উত্তর দেওয়া হয়নি"],
["No detailed description has been added for this product yet.","এই প্রোডাক্টের জন্য এখনো কোনো বিস্তারিত বিবরণ যোগ করা হয়নি।"],
["Enlarge image","ছবি বড় করুন"],
["Display: check it in front of the delivery man or return it","ডিসপ্লে: ডেলিভারিম্যানের সামনে চেক করে নিন বা ফেরত দিন"],
["Please log in before ordering.","অর্ডার করতে আগে লগইন করুন।"],
["Please log in before adding to cart.","কার্টে যোগ করতে আগে লগইন করুন।"],
["Please log in before adding to your wishlist.","উইশলিস্টে যোগ করতে আগে লগইন করুন।"],
["Please enter the phone number used when ordering.","দয়া করে অর্ডারের সময় ব্যবহৃত ফোন নম্বরটি দিন।"],
["Please enter both your name and your question.","দয়া করে নাম এবং প্রশ্ন দুটোই লিখুন।"],
["Please give a rating (stars).","দয়া করে রেটিং (স্টার) দিন।"],
["✅ Your question has been submitted. The seller will reply soon.","✅ আপনার প্রশ্নটি জমা হয়েছে। বিক্রেতা শীঘ্রই উত্তর দেবেন।"],
["✅ Thank you! Your review has been added.","✅ ধন্যবাদ! আপনার রিভিউ যোগ হয়েছে।"],
["❌ This product is currently out of stock.","❌ এই প্রোডাক্টটি বর্তমানে স্টকে নেই।"],
["Link copied to clipboard","লিংক কপি হয়েছে"],
["Product Details - Smart Tech Zone","প্রোডাক্টের বিবরণ - Smart Tech Zone"],
["Product","প্রোডাক্ট"],
/* ---- কার্ট ---- */
["Your Cart","আপনার কার্ট"],
["Your cart is empty.","আপনার কার্ট খালি।"],
["Start shopping →","কেনাকাটা শুরু করুন →"],
["Cart - Smart Tech Zone","কার্ট - Smart Tech Zone"],
["Checkout","চেকআউট করুন"],
["Subtotal","সাবটোটাল"],
["Delivery charge: ৳80 inside Dhaka, ৳115 outside Dhaka (added on the checkout page)","ঢাকার ভেতরে ডেলিভারি চার্জ ৳৮০, ঢাকার বাইরে ৳১১৫ (checkout পেজে যোগ হবে)"],
["Total (delivery charge will be shown on the next page)","মোট (ডেলিভারি চার্জসহ পরবর্তী পেজে দেখানো হবে)"],
["Remove","সরান"],
["Product","প্রোডাক্ট"],
];
var P2 = [
/* ---- চেকআউট ---- */
["Checkout","চেকআউট"],
["Checkout - Smart Tech Zone","চেকআউট - Smart Tech Zone"],
["Delivery & Billing Information","ডেলিভারি ও বিলিং তথ্য"],
["Name","নাম"],
["Your full name","আপনার পুরো নাম"],
["Phone number","ফোন নাম্বার"],
["Email (optional)","ইমেইল (ঐচ্ছিক)"],
["Delivery area","ডেলিভারি এলাকা"],
["Inside Dhaka","ঢাকার ভেতরে"],
["Outside Dhaka","ঢাকার বাইরে"],
["Full address","সম্পূর্ণ ঠিকানা"],
["House/holding number, road, area","বাসা/হোল্ডিং নাম্বার, রোড, এলাকা"],
["Location is accurate, so union and village/mohalla are optional. (Add them if you know them, it makes delivery easier.)","লোকেশন সঠিক, তাই ইউনিয়ন ও গ্রাম/মহল্লা ঐচ্ছিক। (জানা থাকলে দিন, ডেলিভারি আরও সহজ হবে।)"],
["Location is not clear, so please give your union and village/mohalla.","লোকেশন পরিষ্কার নয়, তাই ইউনিয়ন ও গ্রাম/মহল্লা দিন।"],
["Division","বিভাগ"],
["District","জেলা"],
["Union / Pourashava","ইউনিয়ন / পৌরসভা"],
["Pourashava / area name","পৌরসভা / এলাকার নাম"],
["House / holding no. and road","বাসা/হোল্ডিং নাম্বার ও রোড"],
["House/holding no., road/block, landmark","বাসা/হোল্ডিং নাম্বার, রোড/ব্লক, ল্যান্ডমার্ক"],
["Please fill in every address field (thana, area/mohalla, house/holding).","দয়া করে ঠিকানার সব ঘর (থানা, এলাকা/মহল্লা, বাসা/হোল্ডিং) পূরণ করুন।"],
["Please fill in every address field (division, district, upazila, union/pourashava, village/mohalla, house/holding).","দয়া করে ঠিকানার সব ঘর (বিভাগ, জেলা, উপজেলা, ইউনিয়ন/পৌরসভা, গ্রাম/মহল্লা, বাসা/হোল্ডিং) পূরণ করুন।"],
["Order note (optional)","অর্ডার নোট (ঐচ্ছিক)"],
["Write any special instruction","কোনো বিশেষ নির্দেশনা থাকলে লিখুন"],
["Delivery option","ডেলিভারি অপশন"],
["Standard delivery","স্ট্যান্ডার্ড ডেলিভারি"],
["Same-day delivery","সেইম ডে ডেলিভারি"],
["Courier service","কুরিয়ার সার্ভিস"],
["Which courier gives better service in your area? Please choose one.","আপনার এলাকায় কোন কুরিয়ারের সার্ভিস তুলনামূলক ভালো? সেটি বেছে নিন।"],
["Suggest another courier if you have one (optional)","অন্য কোনো কুরিয়ারের সাজেশন থাকলে লিখুন (ঐচ্ছিক)"],
["e.g. Paperfly","যেমন: Paperfly"],
["Please choose a courier service.","দয়া করে একটি কুরিয়ার সার্ভিস বেছে নিন।"],
["+ Add an alternative phone number (optional)","+ বিকল্প ফোন নাম্বার যোগ করুন (ঐচ্ছিক)"],
["Alternative phone number (optional)","বিকল্প ফোন নাম্বার (ঐচ্ছিক)"],
["Alternative phone number must be a valid mobile number (e.g. 017XXXXXXXX).","বিকল্প ফোন নাম্বার সঠিক মোবাইল নাম্বার হতে হবে (যেমন 017XXXXXXXX)।"],
["Alternative number must be different from your main number.","বিকল্প নাম্বার মূল নাম্বার থেকে আলাদা হতে হবে।"],
["Standard delivery charge applies","সাধারণ ডেলিভারি চার্জ প্রযোজ্য"],
["Same-day delivery is available with Cash on Delivery only.","সেইম ডে ডেলিভারিতে শুধুমাত্র ক্যাশ অন ডেলিভারি সুবিধা রয়েছে।"],
["Same-day delivery (Cash on Delivery only) — the delivery charge will be told after the order is confirmed","একই দিনে ডেলিভারি (শুধুমাত্র ক্যাশ অন ডেলিভারি) — ডেলিভারি চার্জ অর্ডার কনফার্ম হওয়ার পর জানানো হবে"],
["Charge will be told after confirmation","চার্জ কনফার্মের পর জানানো হবে"],
["The delivery charge will be told after the order is confirmed","অর্ডার কনফার্ম হওয়ার পর জানানো হবে"],
["Payment method","পেমেন্ট পদ্ধতি"],
["How would you like to pay?","কোন মাধ্যমে পেমেন্ট করবেন?"],
["Online payment","অনলাইন পেমেন্ট"],
["Pay for the product in cash when you receive it","প্রোডাক্ট হাতে পেয়ে টাকা পরিশোধ করুন"],
["Pay now by sending money with bKash, Nagad or Rocket","bKash, Nagad অথবা Rocket-এ Send Money করে এখনই পরিশোধ করুন"],
["Choose bKash, Nagad or Rocket.","bKash, Nagad বা Rocket বেছে নিন।"],
["Open your bKash / Nagad / Rocket app","আপনার bKash / Nagad / Rocket অ্যাপ খুলে"],
["Send the payment screenshot on WhatsApp","WhatsApp এ স্ক্রিনশট পাঠান / Send screenshot on WhatsApp"],
["Enter the TrxID you got after paying","পেমেন্ট শেষে পাওয়া"],
["and write the number you sent from below","এবং যে নম্বর থেকে পাঠিয়েছেন সেটা নিচে লিখুন"],
["TrxID (for example 8N7A6D5E4C)","TrxID (যেমন 8N7A6D5E4C)"],
["The number you sent from (01XXXXXXXXX)","যে নম্বর থেকে টাকা পাঠিয়েছেন (01XXXXXXXXX)"],
["We will confirm the payment by matching the TrxID before processing your order. The order will not be processed if the TrxID is wrong or the amount is short.","আমরা TrxID মিলিয়ে পেমেন্ট নিশ্চিত করার পরই অর্ডার প্রসেস হবে। ভুল TrxID বা কম টাকা পাঠালে অর্ডার প্রসেস হবে না।"],
["Enter the correct TrxID (English letters and numbers).","সঠিক TrxID লিখুন (ইংরেজি অক্ষর ও সংখ্যা)।"],
["Write the mobile number you sent the money from correctly.","যে নম্বর থেকে টাকা পাঠিয়েছেন সেই মোবাইল নম্বরটি সঠিকভাবে লিখুন।"],
["Copy","কপি করুন"],
["Copied ✓","কপি হয়েছে ✓"],
["Call 01718381066","কল করুন / Call 01718381066"],
["One more step to place your order","অর্ডার সম্পন্ন করতে একটি ধাপ বাকি / One more step to place your order"],
["Because of your earlier delivery record, we cannot process your order on Cash on Delivery right now. But if you pay the delivery charge in advance, you can order as a valued Smart Tech Zone customer.","আপনার আগের ডেলিভারি রেকর্ডের কারণে এই মুহূর্তে ক্যাশ অন ডেলিভারিতে আপনার অর্ডারটি প্রসেস করা সম্ভব হচ্ছে না। তবে ডেলিভারি চার্জ অগ্রিম প্রদান করলে আপনি Smart Tech Zone এর একজন সম্মানিত কাস্টমার হিসেবে অর্ডার করার সুযোগ পাবেন।"],
["If you accept the delivery, this amount is deducted from your total bill. If you do not accept the delivery, the advance charge is not refundable.","ডেলিভারি গ্রহণ করলে এই টাকা আপনার মোট বিল থেকে বাদ যাবে। ডেলিভারি গ্রহণ না করলে অগ্রিম চার্জ ফেরতযোগ্য নয়।"],
["Advance delivery charge, Outside Dhaka","অগ্রিম ডেলিভারি চার্জ, ঢাকার বাইরে / Outside Dhaka"],
["Advance delivery charge, Inside Dhaka","অগ্রিম ডেলিভারি চার্জ, ঢাকার মধ্যে / Inside Dhaka"],
["Pay online instead","অনলাইন পেমেন্টে অর্ডার করুন / Pay online instead"],
["Place order (Cash on Delivery)","অর্ডার কনফার্ম করুন (ক্যাশ অন ডেলিভারি)"],
["Place order (submit payment)","অর্ডার কনফার্ম করুন (পেমেন্ট জমা দিন)"],
["Place order (paid with Wallet)","অর্ডার কনফার্ম করুন (Wallet দিয়ে পরিশোধ)"],
["Order summary","অর্ডার সামারি"],
["Total (excluding delivery charge)","মোট (ডেলিভারি চার্জ ছাড়া)"],
["Total","মোট"],
["Delivery charge","ডেলিভারি চার্জ"],
["Free (Victory Month offer)","ফ্রি (বিজয়ের মাসের অফার)"],
["Free","ফ্রি"],
["Items and parcels from different shops come as separate parcels, so a delivery charge applies per parcel.","আলাদা আলাদা দোকানের পণ্য আলাদা পার্সেলে আসবে, তাই প্রতি পার্সেলে ডেলিভারি চার্জ।"],
["Your cart is empty — add some products to your cart before ordering.","আপনার কার্ট খালি — অর্ডার করার আগে কিছু প্রোডাক্ট কার্টে যোগ করুন।"],
["Promotions","প্রমোশন"],
["Coupon code","কুপন কোড"],
["Promo code (for example HELLOSTZ)","প্রোমো কোড (যেমন HELLOSTZ)"],
["Apply","প্রয়োগ করুন"],
["Enter a coupon code.","কুপন কোড লিখুন।"],
["The coupon could not be verified.","কুপন যাচাই করা যায়নি।"],
["Coupon / Discount","কুপন / ডিসকাউন্ট"],
["Verifying...","যাচাই হচ্ছে..."],
["Processing...","প্রসেস হচ্ছে..."],
["Your coins:","আপনার কয়েন:"],
["You will get coins","কয়েন পাবেন"],
["Coins can be used as a discount once you have collected them.","কয়েন জমলে ছাড় হিসেবে ব্যবহার করা যাবে।"],
["(Double coins week is on!)","(দ্বিগুণ কয়েন সপ্তাহ চলছে!)"],
["Coins cannot be used on this order.","এই অর্ডারে কয়েন ব্যবহার করা যাচ্ছে না।"],
["and send to this number:","বেছে নিন এবং এই নম্বরে পাঠান:"],
["Amount to pay (the full order total, not less or more):","টাকার পরিমাণ (পুরো অর্ডারের টাকা, কম বা বেশি নয়):"],
["Use STZ Wallet balance","STZ Wallet ব্যালেন্স ব্যবহার করুন"],
["Deducted from STZ Wallet","STZ Wallet থেকে কাটা হবে"],
["The bill is deducted from your balance and you pay the rest at delivery.","ব্যালেন্স থেকে বিল কাটা হবে, বাকিটা ডেলিভারির সময় দিতে হবে।"],
["Wallet can only be used with Cash on Delivery (standard delivery) orders.","Wallet শুধু ক্যাশ অন ডেলিভারি (স্ট্যান্ডার্ড ডেলিভারি) অর্ডারের সাথে ব্যবহার করা যায়।"],
["📍 Delivery location (optional)","📍 ডেলিভারি লোকেশন (ঐচ্ছিক)"],
["📍 Share location (recommended)","📍 লোকেশন শেয়ার করুন (প্রস্তাবিত)"],
["📍 Add location","📍 লোকেশন দিন"],
["🔄 Retake","🔄 আবার নিন"],
["✅ Location captured","✅ লোকেশন নেওয়া হয়েছে"],
["✅ Map link found.","✅ ম্যাপ লিংক পাওয়া গেছে।"],
["Getting location...","লোকেশন নেওয়া হচ্ছে..."],
["Another place?","অন্য জায়গা?"],
["Google Maps link of another place (https://maps.app.goo.gl/...)","অন্য জায়গার Google Maps লিংক (https://maps.app.goo.gl/...)"],
["Open the place in the Google Maps app, tap Share, tap \"Copy link\" and paste it here.","Google Maps অ্যাপে জায়গাটা খুলে Share চেপে \"Copy link\" করে পেস্ট করুন।"],
["The rider will find your address easily. You can still order without it.","রাইডার সহজে ঠিকানা পাবে। না দিলেও অর্ডার করা যাবে।"],
["With your location the rider reaches the right place faster and the delivery is more certain.","লোকেশন দিলে রাইডার ঠিক জায়গায় দ্রুত পৌঁছাবে এবং ডেলিভারি নিশ্চিত হবে।"],
["By sharing your location you agree that it may be used for delivery and to show offers and ads relevant to your area.","লোকেশন শেয়ার করলে আপনি সম্মতি দিচ্ছেন যে এটা ডেলিভারি এবং আপনার এলাকার প্রাসঙ্গিক অফার ও বিজ্ঞাপন দেখাতে ব্যবহার হতে পারে।"],
["Location could not be found. Check that your phone's location (GPS) is on. You can still order without it.","লোকেশন পাওয়া যায়নি। ফোনের লোকেশন (GPS) অন আছে কিনা দেখুন। না দিলেও অর্ডার করা যাবে।"],
["Getting the location is taking time. Try again, or paste a map link below.","লোকেশন পেতে সময় লাগছে। আবার চেষ্টা করুন, অথবা নিচে ম্যাপ লিংক দিন।"],
["Location permission was not given. If you want, allow location for this site in your browser settings. You can still order without it.","লোকেশনের অনুমতি দেওয়া হয়নি। চাইলে ব্রাউজারের সেটিংসে এই সাইটকে লোকেশন অনুমতি দিন। না দিলেও অর্ডার করা যাবে।"],
["This does not look like a Google Maps link, so it will not be saved. Copy the link from Google Maps and paste it.","এটা Google Maps লিংক মনে হচ্ছে না, তাই সেভ হবে না। Google Maps থেকে \"Copy link\" করে দিন।"],
["Please select the delivery area (inside/outside Dhaka).","দয়া করে ডেলিভারি এলাকা (ঢাকার ভেতরে/বাইরে) নির্বাচন করুন।"],
["Please enter your name, phone number and address.","দয়া করে নাম, ফোন নাম্বার এবং ঠিকানা দিন।"],
["Please fill in your name, phone number, address and delivery area.","দয়া করে নাম, ফোন নাম্বার, ঠিকানা ও ডেলিভারি এলাকা পূরণ করুন।"],
["Enter your phone number.","ফোন নাম্বার দিন।"],
["Correct your phone number.","ফোন নাম্বার ঠিক করুন।"],
["Enter a correct mobile number (for example 017XXXXXXXX).","সঠিক মোবাইল নাম্বার দিন (যেমন 017XXXXXXXX)।"],
["The order could not be placed.","অর্ডার করা যায়নি।"],
["Orders cannot be accepted right now.","অর্ডার গ্রহণ করা যাচ্ছে না।"],
["Network problem, please try again.","নেটওয়ার্ক সমস্যা, আবার চেষ্টা করুন।"],
["Edit","এডিট"],
["Welcome to Smart Tech Zone! Please log in.","Smart Tech Zone-এ স্বাগতম! অনুগ্রহ করে লগইন করুন।"],
["Welcome to Smart Tech Zone!","Smart Tech Zone-এ স্বাগতম!"],
/* ---- লগইন / রেজিস্টার ---- */
["Log in - Smart Tech Zone","লগইন - Smart Tech Zone"],
["New customer?","নতুন কাস্টমার?"],
["Register →","রেজিস্টার করুন →"],
["Log in with your password","পাসওয়ার্ড দিয়ে লগইন করুন"],
["Phone number or email*","ফোন নম্বর অথবা ইমেইল*"],
["Phone number or email","ফোন নম্বর অথবা ইমেইল"],
["Password*","পাসওয়ার্ড*"],
["Password","পাসওয়ার্ড"],
["Forgot your password?","পাসওয়ার্ড ভুলে গেছেন?"],
["Log in first to order. If you do not have an account, press \"Register\" above — the products in your cart will stay.","অর্ডার করতে আগে লগইন করুন। অ্যাকাউন্ট না থাকলে ওপরের \"রেজিস্টার করুন\" চাপুন, আপনার কার্টের পণ্য থেকে যাবে।"],
["or","অথবা"],
["Your phone number or email","আপনার ফোন নম্বর অথবা ইমেইল"],
["Your password","আপনার পাসওয়ার্ড"],
["Show password","পাসওয়ার্ড দেখান"],
["Hide password","পাসওয়ার্ড লুকান"],
["Log in with Facebook","Facebook দিয়ে লগইন"],
["Enter both your phone number or email and your password.","ফোন নম্বর অথবা ইমেইল এবং পাসওয়ার্ড দুটোই দিন।"],
["Could not log in.","লগইন করা যায়নি।"],
["Logging in...","লগইন হচ্ছে..."],
["Logged in. Please wait a moment...","লগইন হয়েছে। একটু অপেক্ষা করুন..."],
["Welcome,","স্বাগতম,"],
["Facebook login failed.","Facebook লগইন ব্যর্থ হয়েছে।"],
["Google login failed.","Google লগইন ব্যর্থ হয়েছে।"],
["❌ Facebook has not loaded yet. Please try again in a moment.","❌ Facebook এখনো লোড হয়নি, একটু পর আবার চেষ্টা করুন।"],
["Facebook has not loaded yet. Please try again in a moment.","Facebook এখনো লোড হয়নি, একটু পর আবার চেষ্টা করুন।"],
["❌ Facebook login was cancelled.","❌ Facebook লগইন বাতিল করা হয়েছে।"],
["Facebook login was cancelled.","Facebook লগইন বাতিল করা হয়েছে।"],
["There was a connection problem. Please try again shortly.","সংযোগে সমস্যা হয়েছে, একটু পর আবার চেষ্টা করুন।"],
["Your browser is not letting this site store data, so your login cannot be kept. Open the site in Chrome or another browser, or turn on cookies/site data for this site in your browser settings.","আপনার ব্রাউজার সাইট ডেটা সংরক্ষণ করতে দিচ্ছে না, তাই লগইন ধরে রাখা যাচ্ছে না। সাইটটা Chrome বা অন্য ব্রাউজারে খুলুন, অথবা ব্রাউজারের সেটিংসে এই সাইটের কুকি/সাইট ডেটা চালু করুন।"],
["You need to log in to add to your wishlist. Go to the login page now?","উইশলিস্টে যোগ করতে আগে লগইন করতে হবে। এখন লগইন পেজে যেতে চান?"],
["Create a new account on Smart Tech Zone","স্মার্ট টেক জোন-এ নতুন একাউন্ট তৈরি করুন"],
["Already have an account?","আগে থেকেই অ্যাকাউন্ট আছে?"],
["Enter your phone number","আপনার ফোন নম্বর লিখুন"],
["For example: 017XXXXXXXX","যেমন: 017XXXXXXXX"],
["SMS verification code","SMS ভেরিফিকেশন কোড"],
["6-digit code","৬ সংখ্যার কোড"],
["Checking the SMS verification status…","SMS ভেরিফিকেশনের অবস্থা যাচাই হচ্ছে…"],
["At least 6 characters","কমপক্ষে ৬ অক্ষরের পাসওয়ার্ড"],
["Birthday","জন্মদিন"],
["(optional)","(ঐচ্ছিক)"],
["Month","মাস"],["Day","দিন"],["Year","বছর"],
["Birth month","জন্মের মাস"],["Birth day","জন্মের দিন"],["Birth year","জন্মের বছর"],
["Gender","লিঙ্গ"],
["Select","নির্বাচন করুন"],
["Male","পুরুষ"],["Female","নারী"],["Other","অন্যান্য"],
["Full name","পুরো নাম"],
["I want to receive special offers and promotion news by SMS.","SMS-এর মাধ্যমে বিশেষ অফার ও প্রমোশনের খবর পেতে চাই।"],
["By clicking 'SIGN UP' I agree to the","‘SIGN UP’ ক্লিক করার মাধ্যমে আমি"],
["Terms of Use","ব্যবহারের শর্তাবলি"],
["and","ও"],
["Privacy Policy","গোপনীয়তা নীতি"],
["I agree.","মেনে নিচ্ছি।"],
["Or, sign up with","অথবা, সাইন আপ করুন"],
["Google is loading…","Google লোড হচ্ছে…"],
["Sign up with Google","Google দিয়ে সাইন আপ করুন"],
["Add a recovery email (optional)","রিকভারি ইমেইল যোগ করুন (ঐচ্ছিক)"],
["Email","ইমেইল"],
["You will get a reset link at this email if you forget your password.","পাসওয়ার্ড ভুলে গেলে এই ইমেইলে রিসেট লিংক পাবেন।"],
["Create account","অ্যাকাউন্ট তৈরি করুন"],
["Create account - Smart Tech Zone","অ্যাকাউন্ট তৈরি করুন - Smart Tech Zone"],
["Qty:","পরিমাণ:"],
["Seller:","বিক্রেতা:"],
["Discount (10%)","ডিসকাউন্ট (১০%)"],
];
var P3 = [
["Phone number","ফোন নম্বর"],
["Phone","ফোন"],
["Checkout","চেকআউট করুন"],
["Search","খুঁজুন"],
["Add to cart","কার্টে যোগ করুন"],
["Out of stock","স্টকে নেই"],
["No Brand","ব্র্যান্ড নেই"],
["Delivery charge","ডেলিভারি চার্জ"],
["Sign Up","সাইন আপ"],
["Log In","লগইন করুন"],
["Login","লগইন করুন"],
["Continue shopping","কেনাকাটা চালিয়ে যান"],
["Cart is empty","কার্ট খালি"],
["Register","রেজিস্টার করুন"],
["Sign up","সাইন আপ করুন"],
["Sign up and get 10% off your first order!","সাইন আপ করলেই প্রথম অর্ডারে ১০% ছাড়!"],
];

  /* ---- ধাপ ১: অর্ডার সফল/ব্যর্থ, পাসওয়ার্ড রিসেট, ট্র্যাক, শপ, ৪০৪ (এই পেজগুলো বাংলায় লেখা, তাই বাংলা বানান হুবহু পেজের মতো) ---- */
var P4 = [
["Order placed successfully!","অর্ডার সফলভাবে সম্পন্ন হয়েছে!"],
["Order placed successfully","অর্ডার সফল হয়েছে"],
["Order completed","অর্ডার সম্পন্ন হয়েছে"],
["Your payment was successful and the order has been sent for processing.","আপনার পেমেন্ট সফলভাবে সম্পন্ন হয়েছে এবং অর্ডারটি প্রসেসিংয়ে পাঠানো হয়েছে।"],
["To track your order, use your phone number and the order number above.","অর্ডার ট্র্যাক করতে আপনার ফোন নাম্বার এবং উপরের অর্ডার নাম্বারটি ব্যবহার করুন।"],
["If you have any questions, please contact us.","কোনো প্রশ্ন থাকলে আমাদের সাথে যোগাযোগ করুন।"],
["Payment problem? WhatsApp us","পেমেন্টে সমস্যা? WhatsApp করুন"],
["Track order","অর্ডার ট্র্যাক করুন"],
["Continue shopping","কেনাকাটা চালিয়ে যান"],
["Payment failed","পেমেন্ট ব্যর্থ হয়েছে"],
["Sorry, your payment could not be completed. Your order is saved, but it will not be processed without payment.","দুঃখিত, আপনার পেমেন্ট সম্পন্ন করা যায়নি। অর্ডারটি সংরক্ষিত আছে, তবে পেমেন্ট ছাড়া প্রসেস করা হবে না।"],
["Please try again or use a different payment method.","অনুগ্রহ করে আবার চেষ্টা করুন অথবা অন্য কোনো পেমেন্ট পদ্ধতি ব্যবহার করুন।"],
["Back to cart","কার্টে ফিরে যান"],
["Payment cancelled","পেমেন্ট বাতিল করা হয়েছে"],
["You cancelled the payment process. No money was deducted.<br>You can place the order again if you wish.","আপনি পেমেন্ট প্রক্রিয়াটি বাতিল করেছেন। কোনো টাকা কাটা হয়নি।<br>চাইলে আবার অর্ডার করতে পারেন।"],
["Reset password","পাসওয়ার্ড রিসেট"],
["Forgot your password?","পাসওয়ার্ড ভুলে গেছেন?"],
["Enter your phone number or email. If your account has an email, we will send a password reset link there.","আপনার ফোন নাম্বার বা ইমেইল দিন। অ্যাকাউন্টে ইমেইল দেওয়া থাকলে সেখানে পাসওয়ার্ড রিসেটের লিংক পাঠানো হবে।"],
["Phone number or email","ফোন নাম্বার বা ইমেইল"],
["Send reset link","রিসেট লিংক পাঠান"],
["If your account has no email, or you did not get the link","অ্যাকাউন্টে ইমেইল দেওয়া না থাকলে বা লিংক না পেলে"],
["contact us","আমাদের সাথে যোগাযোগ করুন"],
[". If you signed up with Google or Facebook, log in with that instead.","। Google বা Facebook দিয়ে খুলে থাকলে সেটা দিয়েই লগইন করুন।"],
["← Back to login","← লগইন পেজে ফিরে যান"],
["01XXXXXXXXX or example@gmail.com","01XXXXXXXXX অথবা example@gmail.com"],
["Sending...","পাঠানো হচ্ছে..."],
["Enter your phone number or email.","ফোন নাম্বার বা ইমেইল দিন।"],
["Could not send the reset link.","রিসেট লিংক পাঠানো যায়নি।"],
["New password","নতুন পাসওয়ার্ড"],
["Enter a new password","নতুন পাসওয়ার্ড দিন"],
["Re-enter password","পাসওয়ার্ড আবার লিখুন"],
["Change password","পাসওয়ার্ড বদলান"],
["Get a new link","নতুন লিংক নিন"],
["At least 6 characters","কমপক্ষে ৬ অক্ষর"],
["Show password","পাসওয়ার্ড দেখান"],
["Hide password","পাসওয়ার্ড লুকান"],
["The two passwords do not match.","দুইটা পাসওয়ার্ড মিলছে না।"],
["Password must be at least 6 characters.","পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।"],
["Could not change the password.","পাসওয়ার্ড বদলানো যায়নি।"],
["Changing...","বদলানো হচ্ছে..."],
["❌ This reset link is not valid. Click the link in your email, or get a new link.","❌ রিসেট লিংকটি সঠিক নয়। ইমেইলের লিংকে ক্লিক করুন, অথবা নতুন লিংক নিন।"],
["Page not found","পেজটি খুঁজে পাওয়া যায়নি"],
["The link you are looking for has been removed or the address is wrong.","আপনি যে লিংকটি খুঁজছেন সেটি সরানো হয়েছে অথবা ঠিকানাটি ভুল।"],
["Back to homepage","হোমপেজে ফিরে যান"],
["Loading...","লোড হচ্ছে..."],
["Shop not found","শপ পাওয়া যায়নি"],
["This shop link is not valid or the shop is not active right now.","এই শপের লিংকটি সঠিক নয় অথবা শপটি এখন চালু নেই।"],
["This shop has no products yet.","এই শপে এখনো কোনো প্রোডাক্ট নেই।"],
["Could not load products.","প্রোডাক্ট লোড করতে সমস্যা হয়েছে।"],
["Track your order","আপনার অর্ডার ট্র্যাক করুন"],
["Track your order","অর্ডার ট্র্যাক করুন"],
["See the latest status of your order without logging in.","লগইন ছাড়াই অর্ডারের সর্বশেষ অবস্থা জানুন।"],
["Order number","অর্ডার নাম্বার"],
["Phone number (the one you gave when ordering)","ফোন নাম্বার (অর্ডারের সময় যেটা দিয়েছিলেন)"],
["Track","ট্র্যাক করুন"],
["If you need help, visit the","সাহায্য লাগলে"],
["page.","দেখুন।"],
["Order number:","অর্ডার নাম্বার:"],
["e.g. STZ-XXXXXXXXXXX","যেমন: STZ-XXXXXXXXXXX"],
["Enter both the order number and the phone number.","অর্ডার নাম্বার এবং ফোন নাম্বার দুটোই দিন।"],
["Order not found. Check that the order ID and phone number are correct.","অর্ডার পাওয়া যায়নি। অর্ডার আইডি ও ফোন নাম্বার ঠিক আছে কিনা দেখুন।"],
["Internet connection or server problem. Please try again in a moment.","ইন্টারনেট সংযোগ বা সার্ভারে সমস্যা। একটু পরে আবার চেষ্টা করুন।"],
["Searching...","খোঁজা হচ্ছে..."],
["Payment due","পেমেন্ট বাকি"],
["Payment completed","পেমেন্ট সম্পন্ন"],
["Payment failed","পেমেন্ট ব্যর্থ"],
["Payment cancelled","পেমেন্ট বাতিল"],
["Latest update:","সর্বশেষ আপডেট:"],
["Courier:","কুরিয়ার:"],
["Tracking code:","ট্র্যাকিং কোড:"],
["Live status from courier","কুরিয়ার থেকে লাইভ স্ট্যাটাস"],
["Cancel order","অর্ডার ক্যান্সেল করুন"],
["Delivery steps","ডেলিভারির ধাপ"],
["Order details","অর্ডারের বিবরণ"],
["Payment being verified","পেমেন্ট যাচাই চলছে"],
["Payment could not be verified. Please tell the hotline 01718381066.","পেমেন্ট যাচাই করা যায়নি, হটলাইন 01718381066-এ জানান"],
["Cash on delivery","ক্যাশ অন ডেলিভারি"],
["Online payment","অনলাইন পেমেন্ট"],
["Quantity:","পরিমাণ:"],
["Subtotal","সাবটোটাল"],
["Coupon discount","কুপন ছাড়"],
["Delivery charge","ডেলিভারি চার্জ"],
["Total","মোট"],
["Delivery address:","ডেলিভারি ঠিকানা:"],
["Watch Packaging Proof video","Packaging Proof ভিডিও দেখুন"]
];

/* ---- হেডারের লগইন-করা মেনু (customer-auth.js), সব পেজে ---- */
var P5 = [
["Sign Out","সাইন আউট"],
["📦 My Orders","📦 আমার অর্ডার"],
["❤️ Wishlist","❤️ উইশলিস্ট"],
["💬 Message Center","💬 মেসেজ সেন্টার"],
["💳 Payment","💳 পেমেন্ট"],
["My Orders","আমার অর্ডার"],
["My Reviews","আমার রিভিউ"],
["My Wishlist & Followed Stores","আমার উইশলিস্ট ও ফলো করা স্টোর"],
["Customer","কাস্টমার"]
];
var PAIRS = [].concat(P, P2, P3, P4, P5, window.STZ_EXTRA_PAIRS || []);  // STZ_EXTRA_PAIRS: lang-info.js (তথ্য/পলিসি পেজ) আগে লোড হলে যুক্ত হয়

  /* ============ ইঞ্জিন ============ */
  var KEY = 'stz_lang';
  var BN_RE = /[ঀ-৿]/;
  // বাংলা ড়/ঢ়/য় দুই ভাবে লেখা যায় (একটা অক্ষর বা ড+নুক্তা); দুটোকে এক করে মেলানো হয়
  function norm(s) { return String(s).replace(/\u09DC/g, '\u09A1\u09BC').replace(/\u09DD/g, '\u09A2\u09BC').replace(/\u09DF/g, '\u09AF\u09BC').replace(/\s+/g, ' ').trim(); }
  function bnDigitsToEn(s) { return s.replace(/[০-৯]/g, function (d) { return String(d.charCodeAt(0) - 0x09E6); }); }
  var E2B = Object.create(null), B2E = Object.create(null), FRAG = [];
  function register(list) {
    list.forEach(function (p) {
      var en = norm(p[0]), bn = norm(p[1]);
      if (p[2] !== 'b2e' && !(en in E2B)) E2B[en] = bn;   // 'b2e' = শুধু বাংলা→ইংরেজি (ছোট/বিরামচিহ্নের লেখা উল্টো দিকে বসালে ভুল জায়গা বদলে যেত)
      if (BN_RE.test(bn) && !(bn in B2E)) B2E[bn] = en;
    });
    FRAG = Object.keys(B2E).filter(function (k) { return k.length >= 10; });
    FRAG.sort(function (a, b) { return b.length - a.length; });
  }
  register(PAIRS);
  var registeredExtra = (window.STZ_EXTRA_PAIRS || []).length;

  // উইজেটের (চ্যাট, লগইন পপআপ, ক্যান্সেল ইত্যাদি) অনুবাদ আলাদা ফাইলে: ভিজিটর ভাষা বেছে নিলেই শুধু লোড হয়
  var scriptEl = document.currentScript, packLoaded = false;
  function loadPack() {
    if (packLoaded) return; packLoaded = true;
    try {
      var base = (scriptEl && scriptEl.src) ? scriptEl.src.replace(/lang\.js(\?.*)?$/, '') : '/';
      var el = document.createElement('script');
      el.src = base + 'lang-widgets.js?v=1'; el.async = true;
      el.onload = function () {
        var extra = window.STZ_EXTRA_PAIRS || [];
        if (extra.length > registeredExtra) { register(extra.slice(registeredExtra)); registeredExtra = extra.length; }
        if (lang) { walk(document); doTitle(); }
      };
      (document.head || document.documentElement).appendChild(el);
    } catch (e) { }
  }

  // সংখ্যাসহ লেখা (গতিশীল): [regex, বদলানোর টেমপ্লেট]
  var R2EN = [
    [/^"(.+)" এর ফলাফল$/, 'Results for "$1"'],
    [/^অর্ডার নাম্বার: (.+)$/, 'Order number: $1'],
    [/^([০-৯][০-৯,.]*[+%]?)$/, '$1'],
    [/^৳ ?([০-৯][০-৯,.]*)$/, '৳ $1'],
    [/^[−-] ?৳ ?([০-৯][০-৯,.]*)$/, '− ৳ $1'],
    [/^([০-৯][০-৯,.]*) কয়েন$/, '$1 coins'],
    [/^STZ Wallet থেকে পরিশোধ: (.+?) \(ক্যান্সেলে ফেরত গেছে\)$/, 'Paid from STZ Wallet: $1 (refunded on cancellation)'],
    [/^STZ Wallet থেকে পরিশোধ: (.+)$/, 'Paid from STZ Wallet: $1'],
    [/^ডেলিভারির সময় দিতে হবে: (.+)$/, 'To pay on delivery: $1'],
    [/^↩️ রিটার্ন রিকোয়েস্ট করা হয়েছে — স্ট্যাটাস: (.+)$/, '↩️ Return requested. Status: $1'],
    [/^✏️ রিভিউ এডিট \((\S+) দিন বাকি\)$/, '✏️ Edit review ($1 days left)'],
    [/^মোট: ৳ ?(.+?) · Wallet-এ ৳ ?(.+?) ফেরত গেছে$/, 'Total: ৳ $1 · ৳ $2 refunded to Wallet'],
    [/^মোট: ৳ ?(.+?) · Wallet-এ ৳ ?(.+?) ফেরত প্রক্রিয়াধীন$/, 'Total: ৳ $1 · ৳ $2 refund in progress to Wallet'],
    [/^মোট: ৳ ?(.+)$/, 'Total: ৳ $1'],
    [/^অর্ডার: (.+?) · ক্যান্সেল: (.+)$/, 'Ordered: $1 · Cancelled: $2'],
    [/^অর্ডার: (\S+) · সংখ্যা: (\S+)$/, 'Order: $1 · Qty: $2'],
    [/^অর্ডার: (.+?) · (.+)$/, 'Order: $1 · $2'],
    [/^আপনি ক্যান্সেল করেছেন · কারণ: (.+)$/, 'Cancelled by you · Reason: $1'],
    [/^Smart Tech Zone ক্যান্সেল করেছে · কারণ: (.+)$/, 'Cancelled by Smart Tech Zone · Reason: $1'],
    [/^অর্ডার #(.+) · মোট ৳ ?(.+)$/, 'Order #$1 · Total ৳$2'],
    [/^অর্ডার (\S+) · (.+)$/, 'Order $1 · $2'],
    [/^ব্যালেন্স (.+)$/, 'Balance $1'],
    [/^কারণ: (.+)$/, 'Reason: $1'],
    [/^❌ রিকোয়েস্ট বাতিল করা হয়েছে — (.+)$/, '❌ Request cancelled — $1'],
    [/^❌ রিকোয়েস্ট বাতিল করা হয়েছে$/, '❌ Request cancelled'],
    [/^আপনি (\S+) STZ Coin পেয়েছেন।$/, 'You earned $1 STZ Coin.'],
    [/^⏳ (\S+) কয়েনের মেয়াদ (.+)-এর মধ্যে শেষ হবে — তার আগে ব্যবহার করুন।$/, '⏳ $1 coins expire by $2. Use them before then.'],
    [/^প্রতি অর্ডার ডেলিভারি হলে পণ্যের দামের (\S+)% কয়েন পাবেন \(এখন দ্বিগুণ কয়েন সপ্তাহ!\)। ১ কয়েন = ১ টাকা ছাড়; চেকআউটে অর্ডারের সর্বোচ্চ (\S+)% পর্যন্ত, কমপক্ষে (\S+) কয়েন জমলে। কয়েনের মেয়াদ (\S+) দিন।$/, 'On every delivered order you get $1% of the product price as coins (it is Double Coin Week now!). 1 coin = ৳1 discount; at checkout up to $2% of the order, once you have at least $3 coins. Coins are valid for $4 days.'],
    [/^প্রতি অর্ডার ডেলিভারি হলে পণ্যের দামের (\S+)% কয়েন পাবেন। ১ কয়েন = ১ টাকা ছাড়; চেকআউটে অর্ডারের সর্বোচ্চ (\S+)% পর্যন্ত, কমপক্ষে (\S+) কয়েন জমলে। কয়েনের মেয়াদ (\S+) দিন।$/, 'On every delivered order you get $1% of the product price as coins. 1 coin = ৳1 discount; at checkout up to $2% of the order, once you have at least $3 coins. Coins are valid for $4 days.'],
    [/^কয়েন প্রোগ্রাম এখন সাময়িক বন্ধ আছে। ১ কয়েন = ১ টাকা ছাড়; চেকআউটে অর্ডারের সর্বোচ্চ (\S+)% পর্যন্ত, কমপক্ষে (\S+) কয়েন জমলে। কয়েনের মেয়াদ (\S+) দিন।$/, 'The coin program is temporarily paused. 1 coin = ৳1 discount; at checkout up to $1% of the order, once you have at least $2 coins. Coins are valid for $3 days.'],
    [/^Online Payment \((.+)\)$/, 'Online Payment ($1)'],
    [/^আপনার (.+) ফোনের জন্য উপযুক্ত পার্টস$/, 'Parts suited for your $1 phone'],
    [/^(.+) মোবাইল রিপ্লেসমেন্ট পার্টস - Smart Tech Zone$/, '$1 Mobile Replacement Parts - Smart Tech Zone'],
    [/^(.+) মোবাইলের রিপ্লেসমেন্ট পার্টস \(ডিসপ্লে, ব্যাটারি, চার্জিং পোর্ট ও আরও\) - Smart Tech Zone$/, '$1 Mobile Replacement Parts (Display, Battery, Charging Port and more) - Smart Tech Zone'],
    [/^প্রসঙ্গ: (.+)$/, 'Topic: $1'],
    [/^(.+) নম্বরে ৬ সংখ্যার কোড SMS করা হবে। এতে আপনার অর্ডারের তথ্য নিরাপদ থাকে।$/, 'We will send a 6-digit code by SMS to $1. This keeps your order details private.'],
    [/^ছবি (\S+) বড় করে দেখুন$/, 'View photo $1 larger'],
    [/^প্যাকিংয়ের ছবি (\S+)$/, 'Packing photo $1'],
    [/^সর্বশেষ আপডেট: (.+)$/, 'Latest update: $1'],
    [/^তারা: ছবি$/, 'They: Photo'],
    [/^আপনি: ছবি$/, 'You: Photo'],
    [/^তারা: (.*)$/, 'They: $1'],
    [/^আপনি: (.*)$/, 'You: $1'],
    [/^\+(\S+) আরো$/, '+$1 more'],
    [/^ভেন্ডর চ্যাট · প্রসঙ্গ: (.+)$/, 'Vendor chat · Topic: $1'],
    [/^পরিমাণ: (\S+)$/, 'Qty: $1'],
    [/^কুপন ছাড় \((.+)\)$/, 'Coupon discount ($1)'],
    [/^Seller Code: (.+) · (\S+)টি প্রোডাক্ট$/, 'Seller Code: $1 · $2 products'],
    [/^(\S+) টি প্রোডাক্ট পাওয়া গেছে$/, '$1 products found'],
    [/^আইটেম মোট \((\S+) টি\)$/, 'Items total ($1)'],
    [/^ডেলিভারি চার্জ \((\S+)টি পার্সেল × ৳ ?(\S+)\)$/, 'Delivery charge ($1 parcels × ৳ $2)'],
    [/^STZ Coin ছাড় \((\S+) কয়েন\)$/, 'STZ Coin discount ($1 coins)'],
    [/^৳ ?(\S+) ছাড়$/, '৳$1 off'],
    [/^প্যাকেজ (\S+) \/ (\S+)$/, 'Package $1 / $2'],
    [/^প্রয়োগ হয়েছে \((.+)\)$/, 'Applied ($1)'],
    [/^কমপক্ষে (\S+) কয়েন জমলে ছাড় হিসেবে ব্যবহার করা যাবে।$/, 'You can use coins as a discount once you have collected at least $1 coins.'],
    [/^🪙 এই অর্ডারে ডেলিভারির পর ~(\S+) কয়েন পাবেন \(দ্বিগুণ কয়েন সপ্তাহ চলছে!\)$/, '🪙 You will get ~$1 coins after delivery of this order (Double coins week is on!)'],
    [/^🪙 এই অর্ডারে ডেলিভারির পর ~(\S+) কয়েন পাবেন$/, '🪙 You will get ~$1 coins after delivery of this order'],
    [/^কয়েন ব্যবহার করুন \(আপনার কয়েন: (\S+)\)$/, 'Use coins (your coins: $1)'],
    [/^এই অর্ডারে (\S+) কয়েন = ৳ ?(\S+) ছাড় \([১1] কয়েন = [১1] টাকা, সর্বোচ্চ (\S+)%\)$/, '$1 coins = ৳$2 off on this order (1 coin = ৳1, up to $3%)'],
    [/^(\S+)টি পার্সেল$/, '$1 parcels']
  ];
  var R2BN = [
    [/^(\d+) Ratings?$/, '$1 টি রেটিং'],
    [/^Qty: (\S+)$/, 'পরিমাণ: $1'],
    [/^Order number: (.+)$/, 'অর্ডার নাম্বার: $1'],
    [/^Seller Code: (.+) · (\S+) products$/, 'Seller Code: $1 · $2টি প্রোডাক্ট'],
    [/^([\d.]+)K\+ sold$/, '$1K+ বিক্রি'],
    [/^৳ ?(\S+) off$/i, '৳$1 ছাড়'],
    [/^Results for "(.+)"$/, '"$1" এর ফলাফল'],
    [/^(\S+) products? found$/, '$1 টি প্রোডাক্ট পাওয়া গেছে'],
    [/^Items total \((\S+)\)$/, 'আইটেম মোট ($1 টি)']
  ];
  // বাংলা অংশ (ক্যাপচার করা) আলাদাভাবে ইংরেজি করা: স্ট্যাটাস/কারণের মতো লেখা রুলের ভেতরে থাকলে
  function tcap(g) {
    var k = norm(g);
    if (k in B2E) return B2E[k];
    var t = k, hit = false;
    for (var i = 0; i < FRAG.length; i++) { if (t.indexOf(FRAG[i]) !== -1) { t = t.split(FRAG[i]).join(B2E[FRAG[i]]); hit = true; } }
    return hit ? t : g;
  }
  function viaRules(rules, s, trCaps) {
    for (var i = 0; i < rules.length; i++) {
      var m = s.match(rules[i][0]);
      if (!m) continue;
      var caps = m.slice(1).map(function (g) { return (trCaps && g && BN_RE.test(g)) ? tcap(g) : g; });
      return rules[i][1].replace(/\$(\d)/g, function (_, d) { return caps[d - 1] == null ? '' : caps[d - 1]; });
    }
    return null;
  }
  function translate(text, lang) {
    if (!text || (lang !== 'en' && lang !== 'bn')) return text;
    var m = String(text).match(/^(\s*)([\s\S]*?)(\s*)$/);
    var core = norm(m[2]);
    if (!core) return text;
    var out = null;
    // "বাংলা / English" জোড়া লেখা (চ্যাট উইজেট ইত্যাদি): যে ভাষা বাছা, শুধু সেই অংশ
    var sl = core.match(/^([^]*?[ঀ-৿][^]*?) \/ ([^ঀ-৿]*[A-Za-z][^ঀ-৿]*)$/);
    if (sl) return m[1] + (lang === 'en' ? sl[2] : sl[1]) + m[3];
    if (lang === 'bn') {
      out = E2B[core];
      if (out == null) out = viaRules(R2BN, core);
    } else {
      out = B2E[core];
      if (out == null) { var c2 = bnDigitsToEn(core); out = viaRules(R2EN, core, true) || (c2 !== core ? viaRules(R2EN, c2, true) : null); }
      if (out == null && BN_RE.test(core)) {
        var s = core, hit = false;
        for (var i = 0; i < FRAG.length; i++) { if (s.indexOf(FRAG[i]) !== -1) { s = s.split(FRAG[i]).join(B2E[FRAG[i]]); hit = true; } }
        if (hit) out = s;
      }
      if (out != null) out = bnDigitsToEn(out);
    }
    if (out == null || out === core) return text;
    return m[1] + out + m[3];
  }

  var lang = null;
  try { var saved = localStorage.getItem(KEY); if (saved === 'en' || saved === 'bn') lang = saved; } catch (e) { }

  var recs = new WeakMap(), attrRecs = new WeakMap();
  var SKIP = /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA|CODE|PRE|SVG|IFRAME)$/;
  var ATTRS = ['placeholder', 'title', 'aria-label'];
  function skipped(el, forAttr) {
    for (var n = el; n && n.nodeType === 1; n = n.parentNode) {
      if ((forAttr ? /^(SCRIPT|STYLE|NOSCRIPT)$/ : SKIP).test(n.tagName) || n.id === 'productDescription' || n.getAttribute('translate') === 'no' || n.hasAttribute('data-notranslate') || (n.classList && n.classList.contains('notranslate'))) return true;
    }
    return false;
  }
  function doText(n) {
    if (!n.parentNode || skipped(n.parentNode)) return;
    var rec = recs.get(n), base;
    if (rec && n.nodeValue === rec.written) base = rec.orig; else { base = n.nodeValue; rec = { orig: base, written: base }; recs.set(n, rec); }
    var t = lang ? translate(base, lang) : base;
    if (t !== n.nodeValue) n.nodeValue = t;
    rec.written = n.nodeValue;
  }
  function doAttrs(el) {
    if (skipped(el, true)) return;
    var map = attrRecs.get(el); if (!map) { map = {}; attrRecs.set(el, map); }
    for (var i = 0; i < ATTRS.length; i++) {
      var a = ATTRS[i], v = el.getAttribute(a);
      if (v == null) continue;
      var rec = map[a];
      if (!(rec && v === rec.written)) { rec = { orig: v, written: v }; map[a] = rec; }
      var t = lang ? translate(rec.orig, lang) : rec.orig;
      if (t !== v) el.setAttribute(a, t);
      rec.written = el.getAttribute(a);
    }
  }
  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { doText(root); return; }
    if (root.nodeType !== 1 && root.nodeType !== 9) return;
    var base = root.nodeType === 9 ? root.body : root;
    if (!base) return;
    if (base.nodeType === 1) doAttrs(base);
    var tw = document.createTreeWalker(base, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, null, false), n;
    while ((n = tw.nextNode())) { if (n.nodeType === 3) doText(n); else doAttrs(n); }
  }
  var titleRec = null;
  function doTitle() {
    var cur = document.title;
    if (!(titleRec && cur === titleRec.written)) titleRec = { orig: cur, written: cur };
    var t = lang ? translate(titleRec.orig, lang) : titleRec.orig;
    if (t !== cur) document.title = t;
    titleRec.written = document.title;
  }

  var queue = [], timer = null;
  function flush() { timer = null; var q = queue; queue = []; for (var i = 0; i < q.length; i++) { try { walk(q[i]); } catch (e) { } } doTitle(); }
  function enqueue(n) { queue.push(n); if (!timer) timer = setTimeout(flush, 25); }
  var observer = null;
  function startObserver() {
    if (observer || !window.MutationObserver) return;
    observer = new MutationObserver(function (list) {
      for (var i = 0; i < list.length; i++) {
        var m = list[i];
        if (m.type === 'childList') { for (var j = 0; j < m.addedNodes.length; j++) enqueue(m.addedNodes[j]); }
        else if (m.type === 'characterData') { var r = recs.get(m.target); if (!r || m.target.nodeValue !== r.written) enqueue(m.target); }
        else if (m.type === 'attributes') { enqueue(m.target); }
      }
    });
    observer.observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }

  // alert / confirm এর লেখাও ভাষা অনুযায়ী
  ['alert', 'confirm', 'prompt'].forEach(function (fn) {
    var orig = window[fn]; if (typeof orig !== 'function') return;
    window[fn] = function (msg) { var a = Array.prototype.slice.call(arguments); if (typeof msg === 'string') a[0] = translate(msg, lang); return orig.apply(window, a); };
  });

  /* ============ ভাষা বাটন ============ */
  var CSS = '.stz-lang{display:inline-flex;align-items:center;border:1px solid #dfe2ea;border-radius:999px;background:#fff;padding:2px;margin-right:10px;box-shadow:0 2px 6px rgba(29,32,48,.08);vertical-align:middle;line-height:1}' +
    '.stz-lang-on #stzChatOtp h3 span,.stz-lang-on #stzChatPre h3 span,.stz-lang-on #stzChatPre label em,.stz-lang-on #stzChatOtp label em,.stz-lang-on #stzChatOtp button em,.stz-lang-on #stzChatPre button em,.stz-lang-on #stzPreWa em,.stz-lang-on #stzVerifyBar em,.stz-lang-on #stzChatPre p small,.stz-lang-on #stzChatOtp p small{display:none!important}' +
    '.stz-lang button{border:0;background:transparent;color:#1d2030;font:600 12px/1 "Poppins","Hind Siliguri","Segoe UI",sans-serif;padding:6px 10px;border-radius:999px;cursor:pointer;transition:background .15s,color .15s;white-space:nowrap}' +
    '.stz-lang button:hover{background:#f2f3f7}' +
    '.stz-lang button.on{background:#1d2030;color:#fff;box-shadow:0 2px 6px rgba(29,32,48,.3)}' +
    '.stz-lang button:focus-visible{outline:2px solid #e74c3c;outline-offset:1px}' +
    '.stz-lang.float{position:fixed;left:12px;bottom:12px;z-index:9998;margin:0}' +
    '@media(max-width:600px){.stz-lang{margin-right:6px}.stz-lang button{padding:5px 8px;font-size:11px}}';
  var box = null;
  function paintButtons() {
    if (!box) return;
    var bs = box.querySelectorAll('button');
    for (var i = 0; i < bs.length; i++) { var on = bs[i].getAttribute('data-l') === lang; bs[i].classList.toggle('on', on); bs[i].setAttribute('aria-pressed', on ? 'true' : 'false'); }
  }
  function mountSwitcher() {
    if (box || !document.body) return;
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    box = document.createElement('div');
    box.className = 'stz-lang'; box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'Language'); box.setAttribute('translate', 'no');
    box.innerHTML = '<button type="button" data-l="en" title="English">EN</button><button type="button" data-l="bn" title="বাংলা">বাংলা</button>';
    box.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('button[data-l]'); if (b) setLang(b.getAttribute('data-l')); });
    var host = document.querySelector('.nav-icons');
    if (host) host.insertBefore(box, host.firstChild);
    else { var nav = document.querySelector('.navbar, header'); if (nav) nav.appendChild(box); else box.classList.add('float'), document.body.appendChild(box); }
    paintButtons();
  }

  function setLang(l) {
    if (l !== 'en' && l !== 'bn') return;
    lang = l;
    try { localStorage.setItem(KEY, l); } catch (e) { }
    document.documentElement.setAttribute('lang', l);
    document.documentElement.classList.add('stz-lang-on'); loadPack();
    walk(document); doTitle(); paintButtons(); startObserver();
    sellerLinks();
    try { window.dispatchEvent(new CustomEvent('stzlangchange', { detail: { lang: l } })); } catch (e) { }
  }

  // "Become a Seller / বিক্রেতা হোন" লিংক: ভিজিটর যে ভাষায় লিংকটা দেখছে, সেলার প্যানেল সেই ভাষায় খুলবে (বাংলা বেছে থাকলে bn, নাহলে en)
  function sellerLinks() {
    var want = lang === 'bn' ? 'bn' : 'en';
    var as = document.querySelectorAll('a[href*="admin.smarttechzone.com.bd/vendor"]');
    for (var i = 0; i < as.length; i++) {
      try { var u = new URL(as[i].href); u.searchParams.set('lang', want); as[i].href = u.toString(); } catch (e) { }
    }
  }
  function init() {
    mountSwitcher();
    sellerLinks();
    if (lang) { document.documentElement.setAttribute('lang', lang); document.documentElement.classList.add('stz-lang-on'); loadPack(); walk(document); doTitle(); startObserver(); }
    paintButtons();
  }
  window.STZ_LANG = { get: function () { return lang; }, set: setLang, t: function (s) { return translate(s, lang); } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
