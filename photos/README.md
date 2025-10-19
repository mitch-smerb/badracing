# Photo Organization

This folder contains all photos for the BAD Racing website.

## Folder Structure

### `/photos/austin/`
**Austin F1 Photos Only**
- Photos taken at Circuit of The Americas and Austin GP events
- These photos appear in the Photo Library (photo-library.html)
- Currently contains 13 Austin F1 photos
- Used in main gallery and Editorial sections

### `/photos/` (root)
**Application Photos (Hot Takes & Editorial)**
- Photos for use in Hot Takes cards
- Photos for use in Editorial articles
- Hero images for blog posts
- Any photos intended for content creation
- These do NOT appear in the Photo Library

## How to Add New Photos

### Austin F1 Photos:
1. Save photo to `/photos/austin/` folder
2. Photo will automatically appear in Photo Library
3. To add to main gallery, edit `main.html` and add:
```html
<div class="gallery-item lightbox-trigger">
  <img src="photos/austin/YOUR-PHOTO.jpeg" alt="Description" loading="lazy">
</div>
```

### Application Photos (Hot Takes/Editorial):
1. Save photo to `/photos/` folder (root)
2. Use in Hot Takes cards, Editorial articles, or blog posts
3. Reference in content-editor.html when creating new content
4. Will NOT appear in Photo Library (by design)

## Current Photos

**Austin Folder (13 photos):**
- 73252C0D-F2ED-47E6-8352-46C0B635D52A_1_105_c.jpeg
- 7899354E-1CE7-4AFB-89B9-F82D8705EF86_1_105_c.jpeg
- 75CA3733-FDB9-4FBE-8CF5-3F0D2D82DAAC_1_105_c.jpeg
- 381EAB3C-C0AB-423C-9686-04AC6D70E266_1_105_c.jpeg
- 55A5668C-B5A2-40F9-AAFA-2CAAB14E638C_1_106_c.jpeg
- 95580AEE-A156-4DAC-A832-0A9404B09903_1_105_c.jpeg
- 296E0379-40DD-4709-AEAC-59059A65043F_1_105_c.jpeg
- 391929A0-DF48-4C43-A129-25A2D45092AF_4_5005_c.jpeg
- 63F58960-A1C5-4848-B687-11DEFA5E6C69_4_5005_c.jpeg
- 85EAC412-3EF9-4FD3-AE09-D977CA20332A_4_5005_c.jpeg
- AF290670-5A9F-4EC9-9D10-593CBEF75799_1_105_c.jpeg
- C852CB2D-E535-44F1-8286-A6A2DF8194EE_1_105_c.jpeg
- F6775D35-EE0C-4BCB-B72A-B0DFC2BB1ED1_4_5005_c.jpeg

**Root Folder (application photos for content):**
- IMG_4454.PNG (Dream in car - used in Editorial)
- IMG_4458.jpeg
- IMG_4865.PNG
- 8339E471-C369-4B9A-9823-77D4D250113F_1_201_a.heic

**Application Images (for Hot Takes & Editorial):**
- norris-piastri-faceoff.jpg (Hot Takes #1 - Papaya Civil War)
- ferrari-flag.jpg (Hot Takes #2 - Bowen's Belief)
- verstappen-redbull.jpg (Hot Takes #3 - The Verstappen Equation)
- austin-restaurant.jpg (Editorial - BAD's Austin Top 10)

**Travel Logistics Images:**
- cota-turn1.jpg (Event Access / Turn 1 Seats card)
- delta-airline.jpg (Flights card)
- marriott-hotel.jpg (Accommodation card)
- avis-mustang.jpg (Car Rental card)
