
```
keg-user
├─ .prettierrc
├─ eslint.config.mjs
├─ jsconfig.json
├─ next.config.mjs
├─ package-lock.json
├─ package.json
├─ public
│  ├─ images
│  │  └─ main
│  │     ├─ banner_swiper_01.jpg
│  │     ├─ banner_swiper_01_mo.jpg
│  │     ├─ banner_swiper_02.jpg
│  │     ├─ banner_swiper_02_mo.jpg
│  │     ├─ banner_swiper_03.jpg
│  │     ├─ banner_swiper_03_mo.jpg
│  │     ├─ review_banner.png
│  │     ├─ rollingBanner.png
│  │     └─ top_banner.png
│  ├─ logo
│  │  ├─ favicon.ico
│  │  ├─ logo_bler.png
│  │  ├─ logo_bler.svg
│  │  └─ logo_bler_white.svg
│  ├─ readme.txt
│  ├─ svg
│  │  ├─ ico_ai.svg
│  │  ├─ ico_alarm.svg
│  │  ├─ ico_apple.svg
│  │  ├─ ico_arrow_checkbox.svg
│  │  ├─ ico_arrow_down.svg
│  │  ├─ ico_arrow_end.svg
│  │  ├─ ico_arrow_first.svg
│  │  ├─ ico_arrow_left.svg
│  │  ├─ ico_arrow_right.svg
│  │  ├─ ico_arrow_top.svg
│  │  ├─ ico_calendar.svg
│  │  ├─ ico_cart.svg
│  │  ├─ ico_circle_close.svg
│  │  ├─ ico_close.svg
│  │  ├─ ico_coupon.svg
│  │  ├─ ico_earlybird.svg
│  │  ├─ ico_event.svg
│  │  ├─ ico_eye_off.svg
│  │  ├─ ico_eye_on.svg
│  │  ├─ ico_google.svg
│  │  ├─ ico_hamburger.svg
│  │  ├─ ico_heart.svg
│  │  ├─ ico_kakao.svg
│  │  ├─ ico_lock.svg
│  │  ├─ ico_naver.svg
│  │  ├─ ico_offline.svg
│  │  ├─ ico_search.svg
│  │  ├─ ico_signature.svg
│  │  ├─ ico_talk.svg
│  │  ├─ ico_thunder.svg
│  │  ├─ ico_user.svg
│  │  └─ ico_video.svg
│  └─ temp
│     ├─ bestclass.jpg
│     ├─ bestloadmap.jpg
│     ├─ bestpick.jpg
│     ├─ choppa.png
│     ├─ class.jpg
│     ├─ free.jpg
│     ├─ lecture.jpg
│     ├─ teacher.jpg
│     ├─ user_level.svg
│     └─ wishlist.jpg
├─ README.md
├─ src
│  └─ app
│     ├─ (auth)
│     │  ├─ layout.js
│     │  └─ mypage
│     │     ├─ account
│     │     │  ├─ additional-info
│     │     │  │  └─ page.js
│     │     │  ├─ edit-profile
│     │     │  │  └─ page.js
│     │     │  └─ withdraw
│     │     │     ├─ page.js
│     │     │     └─ result
│     │     │        └─ page.js
│     │     ├─ components
│     │     │  ├─ EasyLogin.js
│     │     │  ├─ index.js
│     │     │  └─ PasswordConfirm.js
│     │     ├─ layout.js
│     │     ├─ learning
│     │     │  ├─ like
│     │     │  │  └─ page.js
│     │     │  ├─ memo
│     │     │  │  └─ page.js
│     │     │  ├─ point
│     │     │  │  └─ page.js
│     │     │  └─ qna
│     │     │     └─ page.js
│     │     ├─ mypage.module.css
│     │     ├─ notifications
│     │     │  └─ page.js
│     │     └─ page.js
│     ├─ (noAuth)
│     │  ├─ auth.module.css
│     │  ├─ components
│     │  │  ├─ AuthAlreadyLink.js
│     │  │  ├─ AuthInfo.js
│     │  │  ├─ AuthInner.js
│     │  │  └─ EasyLogin.js
│     │  ├─ idfind
│     │  │  ├─ page.js
│     │  │  └─ result
│     │  │     └─ page.js
│     │  ├─ layout
│     │  │  └─ AuthLayout.js
│     │  ├─ layout.js
│     │  ├─ login
│     │  │  └─ page.js
│     │  ├─ pwfind
│     │  │  ├─ page.js
│     │  │  └─ result
│     │  │     └─ page.js
│     │  └─ signup
│     │     ├─ form
│     │     │  └─ page.js
│     │     ├─ interest
│     │     │  └─ page.js
│     │     ├─ page.js
│     │     └─ youth
│     │        └─ page.js
│     ├─ (public)
│     │  ├─ class
│     │  │  └─ list
│     │  │     └─ page.js
│     │  ├─ layout.js
│     │  └─ main
│     │     ├─ components
│     │     │  ├─ FloatingMenu.js
│     │     │  ├─ index.js
│     │     │  ├─ MainSection.js
│     │     │  ├─ MainSectionTitle.js
│     │     │  ├─ MainSectionWrapper.js
│     │     │  └─ TopBanner.js
│     │     ├─ main.module.css
│     │     ├─ main.page.js
│     │     └─ sections
│     │        ├─ BestClassSection.js
│     │        ├─ BestPickSection.js
│     │        ├─ BestRoadMapSection.js
│     │        ├─ BottomBannerSection.js
│     │        ├─ CustomClassSection.js
│     │        ├─ EventBannerSection.js
│     │        ├─ FreeClassSection.js
│     │        ├─ HeroSection.js
│     │        ├─ index.js
│     │        ├─ QuickMenuSection.js
│     │        ├─ ReservationSection.js
│     │        └─ WishListSection.js
│     ├─ assets
│     │  ├─ fonts
│     │  │  └─ PretendardVariable.woff2
│     │  ├─ icons
│     │  │  ├─ IcoAlarm.js
│     │  │  ├─ IcoApple.js
│     │  │  ├─ IcoArrowDown.js
│     │  │  ├─ IcoArrowEnd.js
│     │  │  ├─ IcoArrowFirst.js
│     │  │  ├─ IcoArrowLeft.js
│     │  │  ├─ IcoArrowRight.js
│     │  │  ├─ IcoArrowTop.js
│     │  │  ├─ IcoCart.js
│     │  │  ├─ IcoCircleClose.js
│     │  │  ├─ IcoClose.js
│     │  │  ├─ IcoCoupon.js
│     │  │  ├─ IcoEyeOff.js
│     │  │  ├─ IcoEyeOn.js
│     │  │  ├─ IcoGoogle.js
│     │  │  ├─ IcoHamburger.js
│     │  │  ├─ IcoHeart.js
│     │  │  ├─ IcoKakao.js
│     │  │  ├─ IcoLock.js
│     │  │  ├─ IcoNaver.js
│     │  │  ├─ IcoSearch.js
│     │  │  ├─ IcoTalk.js
│     │  │  ├─ IcoThunder.js
│     │  │  ├─ IcoUser.js
│     │  │  ├─ IcoVideo.js
│     │  │  └─ index.js
│     │  ├─ images
│     │  │  └─ choppa.png
│     │  └─ temp
│     │     └─ choppa.png
│     ├─ components
│     │  ├─ Accordion
│     │  │  ├─ Accordion.js
│     │  │  ├─ Accordion.module.css
│     │  │  └─ AccordionContext.js
│     │  ├─ Alert
│     │  │  ├─ Alert.js
│     │  │  └─ Alert.module.css
│     │  ├─ Badge
│     │  │  ├─ Badge.js
│     │  │  └─ Badge.module.css
│     │  ├─ Board
│     │  │  ├─ Board.module.css
│     │  │  └─ BoardView.js
│     │  ├─ Box
│     │  │  ├─ Box.js
│     │  │  └─ Box.module.css
│     │  ├─ Button
│     │  │  ├─ BottomActionGroup.js
│     │  │  ├─ Button.js
│     │  │  └─ Button.module.css
│     │  ├─ Card
│     │  │  ├─ BgCard.js
│     │  │  ├─ Card.js
│     │  │  ├─ Card.module.css
│     │  │  └─ CardContext.js
│     │  ├─ Checkbox
│     │  │  ├─ Checkbox.js
│     │  │  ├─ Checkbox.module.css
│     │  │  └─ CheckboxContext.js
│     │  ├─ DatePicker
│     │  │  ├─ DatePicker.css
│     │  │  └─ DatePicker.js
│     │  ├─ Dialog
│     │  │  ├─ Dialog.js
│     │  │  └─ Dialog.module.css
│     │  ├─ Divider
│     │  │  ├─ Divider.js
│     │  │  └─ Divider.module.css
│     │  ├─ Dropdown
│     │  │  ├─ Dropdown.js
│     │  │  └─ Dropdown.module.css
│     │  ├─ Filter
│     │  │  ├─ Filter.js
│     │  │  └─ Filter.module.css
│     │  ├─ FlexBox
│     │  │  ├─ FlexBox.js
│     │  │  └─ FlexBox.module.css
│     │  ├─ Form
│     │  │  ├─ FileUpload.js
│     │  │  ├─ FileUpload.module.css
│     │  │  ├─ Form.js
│     │  │  └─ Form.module.css
│     │  ├─ Grid
│     │  │  ├─ Grid.js
│     │  │  └─ Grid.module.css
│     │  ├─ Image
│     │  │  ├─ Image.js
│     │  │  └─ Image.module.css
│     │  ├─ InfoBox
│     │  │  ├─ InfoBox.js
│     │  │  └─ InfoBox.module.css
│     │  ├─ InfoList
│     │  │  ├─ InfoList.js
│     │  │  └─ InfoList.module.css
│     │  ├─ LikeButton
│     │  │  ├─ LikeButton.js
│     │  │  └─ LikeButton.module.css
│     │  ├─ List
│     │  │  ├─ List.js
│     │  │  └─ List.module.css
│     │  ├─ Pagination
│     │  │  ├─ Pagination.js
│     │  │  └─ Pagination.module.css
│     │  ├─ Popover
│     │  │  ├─ Popover.js
│     │  │  └─ Popover.module.css
│     │  ├─ Radiobox
│     │  │  ├─ Radiobox.js
│     │  │  ├─ Radiobox.module.css
│     │  │  └─ RadioboxContext.js
│     │  ├─ Responsive
│     │  │  └─ Responsive.js
│     │  ├─ Sidebar
│     │  │  ├─ data.js
│     │  │  ├─ Sidebar.js
│     │  │  ├─ Sidebar.module.css
│     │  │  ├─ SidebarContext.js
│     │  │  └─ SidebarItem.js
│     │  ├─ Swiper
│     │  │  ├─ EdgeButtonSwiper.js
│     │  │  ├─ GradientMaskSwiper.js
│     │  │  ├─ PaginationSwiper.js
│     │  │  └─ Swiper.css
│     │  ├─ Tab
│     │  │  ├─ Tab.js
│     │  │  └─ Tab.module.css
│     │  ├─ Table
│     │  │  ├─ Table.js
│     │  │  ├─ Table.module.css
│     │  │  └─ TableUtil.js
│     │  ├─ Title
│     │  │  ├─ SectionTitle.js
│     │  │  └─ Title.module.css
│     │  ├─ Toast
│     │  │  ├─ Toast.js
│     │  │  └─ Toast.module.css
│     │  └─ Typography
│     │     ├─ Typography.js
│     │     └─ Typography.module.css
│     ├─ hooks
│     │  ├─ useDevice.js
│     │  ├─ useLoginTest.js
│     │  └─ useMediaQuery.js
│     ├─ layout.js
│     ├─ layouts
│     │  ├─ Container
│     │  │  ├─ Container.js
│     │  │  └─ Container.module.css
│     │  ├─ Footer
│     │  │  ├─ Footer.js
│     │  │  └─ Footer.module.css
│     │  ├─ Gnb
│     │  │  ├─ data.js
│     │  │  ├─ Gnb.js
│     │  │  └─ Gnb.module.css
│     │  ├─ Header
│     │  │  ├─ Header.js
│     │  │  └─ Header.module.css
│     │  ├─ index.js
│     │  ├─ layouts.module.css
│     │  ├─ ResultPageLayout
│     │  │  └─ ResultPageLayout.js
│     │  ├─ SidebarLayout
│     │  │  └─ SidebarLayout.js
│     │  └─ Wrap
│     │     ├─ Wrap.js
│     │     └─ Wrap.module.css
│     ├─ page-management
│     │  ├─ page-management.module.css
│     │  └─ page.js
│     ├─ page.js
│     ├─ styles
│     │  └─ globals.css
│     └─ ui
│        ├─ accordion
│        │  └─ page.js
│        ├─ badge
│        │  └─ page.js
│        ├─ board
│        │  └─ page.js
│        ├─ box
│        │  └─ page.js
│        ├─ button
│        │  └─ page.js
│        ├─ card
│        │  └─ page.js
│        ├─ dialog
│        │  └─ page.js
│        ├─ dropdown
│        │  └─ page.js
│        ├─ filter
│        │  └─ page.js
│        ├─ flexBox
│        │  └─ page.js
│        ├─ form
│        │  └─ page.js
│        ├─ grid
│        │  └─ page.js
│        ├─ imagebox
│        │  └─ page.js
│        ├─ infobox
│        │  └─ page.js
│        ├─ infolist
│        │  └─ page.js
│        ├─ list
│        │  └─ page.js
│        ├─ page.js
│        ├─ pagination
│        │  └─ page.js
│        ├─ popover
│        │  └─ page.js
│        ├─ sidebar
│        │  └─ page.js
│        ├─ swiper
│        │  └─ page.js
│        ├─ tab
│        │  └─ page.js
│        ├─ table
│        │  └─ page.js
│        ├─ toast
│        │  └─ page.js
│        ├─ typography
│        │  └─ page.js
│        └─ ui.module.css
├─ svgr-index-template.js
├─ svgr-template.js
└─ svgr.config.js

```
```
keg-user
├─ .prettierrc
├─ eslint.config.mjs
├─ jsconfig.json
├─ next.config.mjs
├─ package-lock.json
├─ package.json
├─ public
│  ├─ images
│  │  └─ main
│  │     ├─ banner_swiper_01.jpg
│  │     ├─ banner_swiper_01_mo.jpg
│  │     ├─ banner_swiper_02.jpg
│  │     ├─ banner_swiper_02_mo.jpg
│  │     ├─ banner_swiper_03.jpg
│  │     ├─ banner_swiper_03_mo.jpg
│  │     ├─ review_banner.png
│  │     ├─ rollingBanner.png
│  │     └─ top_banner.png
│  ├─ logo
│  │  ├─ favicon.ico
│  │  ├─ logo_bler.png
│  │  ├─ logo_bler.svg
│  │  └─ logo_bler_white.svg
│  ├─ readme.txt
│  ├─ svg
│  │  ├─ ico_ai.svg
│  │  ├─ ico_alarm.svg
│  │  ├─ ico_apple.svg
│  │  ├─ ico_arrow_checkbox.svg
│  │  ├─ ico_arrow_down.svg
│  │  ├─ ico_arrow_down_black.svg
│  │  ├─ ico_arrow_end.svg
│  │  ├─ ico_arrow_first.svg
│  │  ├─ ico_arrow_left.svg
│  │  ├─ ico_arrow_right.svg
│  │  ├─ ico_arrow_top.svg
│  │  ├─ ico_calendar.svg
│  │  ├─ ico_cart.svg
│  │  ├─ ico_circle_close.svg
│  │  ├─ ico_close.svg
│  │  ├─ ico_coupon.svg
│  │  ├─ ico_earlybird.svg
│  │  ├─ ico_event.svg
│  │  ├─ ico_eye_off.svg
│  │  ├─ ico_eye_on.svg
│  │  ├─ ico_google.svg
│  │  ├─ ico_hamburger.svg
│  │  ├─ ico_heart.svg
│  │  ├─ ico_kakao.svg
│  │  ├─ ico_lock.svg
│  │  ├─ ico_naver.svg
│  │  ├─ ico_offline.svg
│  │  ├─ ico_search.svg
│  │  ├─ ico_signature.svg
│  │  ├─ ico_talk.svg
│  │  ├─ ico_thunder.svg
│  │  ├─ ico_user.svg
│  │  └─ ico_video.svg
│  └─ temp
│     ├─ bestclass.jpg
│     ├─ bestloadmap.jpg
│     ├─ bestpick.jpg
│     ├─ choppa.png
│     ├─ class.jpg
│     ├─ event.jpg
│     ├─ event_detail.jpg
│     ├─ free.jpg
│     ├─ lecture.jpg
│     ├─ teacher.jpg
│     ├─ user_level.svg
│     └─ wishlist.jpg
├─ README.md
├─ src
│  └─ app
│     ├─ (auth)
│     │  ├─ layout.js
│     │  └─ mypage
│     │     ├─ account
│     │     │  ├─ additional-info
│     │     │  │  └─ page.js
│     │     │  ├─ edit-profile
│     │     │  │  └─ page.js
│     │     │  └─ withdraw
│     │     │     ├─ page.js
│     │     │     └─ result
│     │     │        └─ page.js
│     │     ├─ components
│     │     │  ├─ EasyLogin.js
│     │     │  ├─ index.js
│     │     │  ├─ MyStatus.js
│     │     │  └─ PasswordConfirm.js
│     │     ├─ dashboard
│     │     │  └─ page.js
│     │     ├─ layout.js
│     │     ├─ learning
│     │     │  ├─ like
│     │     │  │  └─ page.js
│     │     │  ├─ memo
│     │     │  │  └─ page.js
│     │     │  ├─ point
│     │     │  │  └─ page.js
│     │     │  └─ qna
│     │     │     └─ page.js
│     │     ├─ lecture
│     │     │  └─ page.js
│     │     ├─ mypage.module.css
│     │     ├─ notifications
│     │     │  └─ page.js
│     │     └─ page.js
│     ├─ (corporate)
│     │  ├─ components
│     │  │  └─ CorporateStatus.js
│     │  ├─ corporate_menu
│     │  │  ├─ layout.js
│     │  │  └─ personal_inquiry
│     │  │     └─ page.js
│     │  └─ layout.js
│     ├─ (noAuth)
│     │  ├─ auth.module.css
│     │  ├─ components
│     │  │  ├─ AuthAlreadyLink.js
│     │  │  ├─ AuthInfo.js
│     │  │  ├─ AuthInner.js
│     │  │  └─ EasyLogin.js
│     │  ├─ idfind
│     │  │  ├─ page.js
│     │  │  └─ result
│     │  │     └─ page.js
│     │  ├─ layout
│     │  │  └─ AuthLayout.js
│     │  ├─ layout.js
│     │  ├─ login
│     │  │  └─ page.js
│     │  ├─ pwfind
│     │  │  ├─ page.js
│     │  │  └─ result
│     │  │     └─ page.js
│     │  └─ signup
│     │     ├─ form
│     │     │  └─ page.js
│     │     ├─ interest
│     │     │  └─ page.js
│     │     ├─ page.js
│     │     └─ youth
│     │        └─ page.js
│     ├─ (public)
│     │  ├─ class
│     │  │  └─ list
│     │  │     └─ page.js
│     │  ├─ event
│     │  │  ├─ detail
│     │  │  │  └─ page.js
│     │  │  ├─ page.js
│     │  │  └─ winner-detail
│     │  │     └─ page.js
│     │  ├─ layout.js
│     │  ├─ main
│     │  │  ├─ components
│     │  │  │  ├─ FloatingMenu.js
│     │  │  │  ├─ index.js
│     │  │  │  ├─ MainSection.js
│     │  │  │  ├─ MainSectionTitle.js
│     │  │  │  ├─ MainSectionWrapper.js
│     │  │  │  └─ TopBanner.js
│     │  │  ├─ main.module.css
│     │  │  ├─ main.page.js
│     │  │  └─ sections
│     │  │     ├─ BestClassSection.js
│     │  │     ├─ BestPickSection.js
│     │  │     ├─ BestRoadMapSection.js
│     │  │     ├─ BottomBannerSection.js
│     │  │     ├─ CustomClassSection.js
│     │  │     ├─ EventBannerSection.js
│     │  │     ├─ FreeClassSection.js
│     │  │     ├─ HeroSection.js
│     │  │     ├─ index.js
│     │  │     ├─ QuickMenuSection.js
│     │  │     ├─ ReservationSection.js
│     │  │     └─ WishListSection.js
│     │  ├─ support
│     │  │  ├─ faq
│     │  │  │  ├─ components
│     │  │  │  │  ├─ Faq.module.css
│     │  │  │  │  └─ FaqAnswer.js
│     │  │  │  └─ page.js
│     │  │  ├─ layout.js
│     │  │  ├─ notice
│     │  │  │  ├─ detail
│     │  │  │  │  └─ page.js
│     │  │  │  └─ page.js
│     │  │  ├─ partnership
│     │  │  │  └─ page.js
│     │  │  └─ voc
│     │  │     └─ page.js
│     │  └─ terms
│     │     ├─ page.js
│     │     └─ terms.module.css
│     ├─ assets
│     │  ├─ fonts
│     │  │  └─ PretendardVariable.woff2
│     │  ├─ icons
│     │  │  ├─ IcoAlarm.js
│     │  │  ├─ IcoApple.js
│     │  │  ├─ IcoArrowDown.js
│     │  │  ├─ IcoArrowEnd.js
│     │  │  ├─ IcoArrowFirst.js
│     │  │  ├─ IcoArrowLeft.js
│     │  │  ├─ IcoArrowRight.js
│     │  │  ├─ IcoArrowTop.js
│     │  │  ├─ IcoCart.js
│     │  │  ├─ IcoCircleClose.js
│     │  │  ├─ IcoClose.js
│     │  │  ├─ IcoCoupon.js
│     │  │  ├─ IcoEyeOff.js
│     │  │  ├─ IcoEyeOn.js
│     │  │  ├─ IcoGoogle.js
│     │  │  ├─ IcoHamburger.js
│     │  │  ├─ IcoHeart.js
│     │  │  ├─ IcoKakao.js
│     │  │  ├─ IcoLock.js
│     │  │  ├─ IcoNaver.js
│     │  │  ├─ IcoSearch.js
│     │  │  ├─ IcoTalk.js
│     │  │  ├─ IcoThunder.js
│     │  │  ├─ IcoUser.js
│     │  │  ├─ IcoVideo.js
│     │  │  └─ index.js
│     │  ├─ images
│     │  │  └─ choppa.png
│     │  └─ temp
│     │     └─ choppa.png
│     ├─ components
│     │  ├─ Accordion
│     │  │  ├─ Accordion.js
│     │  │  ├─ Accordion.module.css
│     │  │  └─ AccordionContext.js
│     │  ├─ Badge
│     │  │  ├─ Badge.js
│     │  │  └─ Badge.module.css
│     │  ├─ Board
│     │  │  ├─ Board.module.css
│     │  │  └─ BoardView.js
│     │  ├─ BoardFilter
│     │  │  ├─ BoardFilter.js
│     │  │  ├─ BoardFilter.module.css
│     │  │  ├─ BoardFilterInput.js
│     │  │  ├─ BoardFilterSelect.js
│     │  │  └─ index.js
│     │  ├─ Box
│     │  │  ├─ Box.js
│     │  │  └─ Box.module.css
│     │  ├─ Button
│     │  │  ├─ BottomActionGroup.js
│     │  │  ├─ Button.js
│     │  │  └─ Button.module.css
│     │  ├─ Card
│     │  │  ├─ BgCard.js
│     │  │  ├─ Card.js
│     │  │  ├─ Card.module.css
│     │  │  └─ CardContext.js
│     │  ├─ Checkbox
│     │  │  ├─ Checkbox.js
│     │  │  ├─ Checkbox.module.css
│     │  │  └─ CheckboxContext.js
│     │  ├─ CircleProgressBar
│     │  │  ├─ CircleProgressBar.js
│     │  │  └─ CircleProgressBar.module.css
│     │  ├─ DatePicker
│     │  │  ├─ DatePicker.css
│     │  │  └─ DatePicker.js
│     │  ├─ Dialog
│     │  │  ├─ Dialog.js
│     │  │  └─ Dialog.module.css
│     │  ├─ Divider
│     │  │  ├─ Divider.js
│     │  │  └─ Divider.module.css
│     │  ├─ Dropdown
│     │  │  ├─ Dropdown.js
│     │  │  └─ Dropdown.module.css
│     │  ├─ EmptyMessage
│     │  │  ├─ EmptyMessage.js
│     │  │  └─ EmptyMessage.module.css
│     │  ├─ Filter
│     │  │  ├─ Filter.js
│     │  │  └─ Filter.module.css
│     │  ├─ FilterForm
│     │  ├─ FlexBox
│     │  │  ├─ FlexBox.js
│     │  │  ├─ FlexBox.module.css
│     │  │  ├─ FlexInner.js
│     │  │  └─ FlexMainConts.js
│     │  ├─ Form
│     │  │  ├─ FileUpload.js
│     │  │  ├─ FileUpload.module.css
│     │  │  ├─ Form.js
│     │  │  └─ Form.module.css
│     │  ├─ Grid
│     │  │  ├─ Grid.js
│     │  │  └─ Grid.module.css
│     │  ├─ Image
│     │  │  ├─ Image.js
│     │  │  └─ Image.module.css
│     │  ├─ InfoBox
│     │  │  ├─ InfoBox.js
│     │  │  └─ InfoBox.module.css
│     │  ├─ InfoList
│     │  │  ├─ InfoList.js
│     │  │  └─ InfoList.module.css
│     │  ├─ LikeButton
│     │  │  ├─ LikeButton.js
│     │  │  └─ LikeButton.module.css
│     │  ├─ List
│     │  │  ├─ List.js
│     │  │  └─ List.module.css
│     │  ├─ MoreButton
│     │  │  └─ MoreButton.js
│     │  ├─ Pagination
│     │  │  ├─ Pagination.js
│     │  │  └─ Pagination.module.css
│     │  ├─ Popover
│     │  │  ├─ Popover.js
│     │  │  └─ Popover.module.css
│     │  ├─ ProductListFilter
│     │  │  ├─ ProductListFilter.js
│     │  │  └─ ProductListFilter.module.css
│     │  ├─ Radiobox
│     │  │  ├─ Radiobox.js
│     │  │  ├─ Radiobox.module.css
│     │  │  └─ RadioboxContext.js
│     │  ├─ Responsive
│     │  │  └─ Responsive.js
│     │  ├─ Sidebar
│     │  │  ├─ data.js
│     │  │  ├─ Sidebar.js
│     │  │  ├─ Sidebar.module.css
│     │  │  ├─ SidebarContext.js
│     │  │  └─ SidebarItem.js
│     │  ├─ Survey
│     │  │  ├─ index.js
│     │  │  ├─ Survey.js
│     │  │  ├─ Survey.module.css
│     │  │  ├─ SurveyChip.js
│     │  │  ├─ SurveyChipGroup.js
│     │  │  ├─ SurveyContext.js
│     │  │  └─ SurveySection.js
│     │  ├─ Swiper
│     │  │  ├─ EdgeButtonSwiper.js
│     │  │  ├─ GradientMaskSwiper.js
│     │  │  ├─ PaginationSwiper.js
│     │  │  └─ Swiper.css
│     │  ├─ Tab
│     │  │  ├─ Tab.js
│     │  │  └─ Tab.module.css
│     │  ├─ Table
│     │  │  ├─ Table.js
│     │  │  ├─ Table.module.css
│     │  │  └─ TableUtil.js
│     │  ├─ Title
│     │  │  ├─ SectionTitle.js
│     │  │  └─ Title.module.css
│     │  ├─ Toast
│     │  │  ├─ Toast.js
│     │  │  └─ Toast.module.css
│     │  └─ Typography
│     │     ├─ Typography.js
│     │     └─ Typography.module.css
│     ├─ constants
│     │  └─ constants.js
│     ├─ dialog
│     │  ├─ PartnershipView.js
│     │  ├─ PartnershipWrite.js
│     │  ├─ PersonalInquiryView.js
│     │  ├─ PersonalInquiryWrite.js
│     │  ├─ VocView.js
│     │  └─ VocWrite.js
│     ├─ hooks
│     │  ├─ useDevice.js
│     │  ├─ useLoginTest.js
│     │  └─ useMediaQuery.js
│     ├─ layout.js
│     ├─ layouts
│     │  ├─ Container
│     │  │  ├─ Container.js
│     │  │  └─ Container.module.css
│     │  ├─ Footer
│     │  │  ├─ Footer.js
│     │  │  └─ Footer.module.css
│     │  ├─ Gnb
│     │  │  ├─ data.js
│     │  │  ├─ Gnb.js
│     │  │  └─ Gnb.module.css
│     │  ├─ Header
│     │  │  ├─ Header.js
│     │  │  └─ Header.module.css
│     │  ├─ index.js
│     │  ├─ layouts.module.css
│     │  ├─ ResultPageLayout
│     │  │  └─ ResultPageLayout.js
│     │  ├─ SidebarLayout
│     │  │  └─ SidebarLayout.js
│     │  └─ Wrap
│     │     ├─ Wrap.js
│     │     └─ Wrap.module.css
│     ├─ page-management
│     │  ├─ page-management.module.css
│     │  └─ page.js
│     ├─ page.js
│     ├─ styles
│     │  └─ globals.css
│     └─ ui
│        ├─ accordion
│        │  └─ page.js
│        ├─ badge
│        │  └─ page.js
│        ├─ board
│        │  └─ page.js
│        ├─ box
│        │  └─ page.js
│        ├─ button
│        │  └─ page.js
│        ├─ card
│        │  └─ page.js
│        ├─ circle-progress-bar
│        │  └─ page.js
│        ├─ dialog
│        │  └─ page.js
│        ├─ dropdown
│        │  └─ page.js
│        ├─ filter
│        │  └─ page.js
│        ├─ flexBox
│        │  └─ page.js
│        ├─ form
│        │  └─ page.js
│        ├─ grid
│        │  └─ page.js
│        ├─ imagebox
│        │  └─ page.js
│        ├─ infobox
│        │  └─ page.js
│        ├─ infolist
│        │  └─ page.js
│        ├─ list
│        │  └─ page.js
│        ├─ page.js
│        ├─ pagination
│        │  └─ page.js
│        ├─ popover
│        │  └─ page.js
│        ├─ sidebar
│        │  └─ page.js
│        ├─ swiper
│        │  └─ page.js
│        ├─ tab
│        │  └─ page.js
│        ├─ table
│        │  └─ page.js
│        ├─ test
│        │  └─ page.js
│        ├─ toast
│        │  └─ page.js
│        ├─ typography
│        │  └─ page.js
│        └─ ui.module.css
├─ svgr-index-template.js
├─ svgr-template.js
└─ svgr.config.js

```
```
keg-user
├─ .prettierrc
├─ eslint.config.mjs
├─ jsconfig.json
├─ next.config.mjs
├─ package-lock.json
├─ package.json
├─ public
│  ├─ images
│  │  └─ main
│  │     ├─ banner_swiper_01.jpg
│  │     ├─ banner_swiper_01_mo.jpg
│  │     ├─ banner_swiper_02.jpg
│  │     ├─ banner_swiper_02_mo.jpg
│  │     ├─ banner_swiper_03.jpg
│  │     ├─ banner_swiper_03_mo.jpg
│  │     ├─ review_banner.png
│  │     ├─ rollingBanner.png
│  │     └─ top_banner.png
│  ├─ logo
│  │  ├─ favicon.ico
│  │  ├─ logo_bler.png
│  │  ├─ logo_bler.svg
│  │  └─ logo_bler_white.svg
│  ├─ readme.txt
│  ├─ svg
│  │  ├─ ico_ai.svg
│  │  ├─ ico_alarm.svg
│  │  ├─ ico_apple.svg
│  │  ├─ ico_arrow_checkbox.svg
│  │  ├─ ico_arrow_down.svg
│  │  ├─ ico_arrow_down_black.svg
│  │  ├─ ico_arrow_end.svg
│  │  ├─ ico_arrow_first.svg
│  │  ├─ ico_arrow_left.svg
│  │  ├─ ico_arrow_right.svg
│  │  ├─ ico_arrow_top.svg
│  │  ├─ ico_calendar.svg
│  │  ├─ ico_cart.svg
│  │  ├─ ico_circle_close.svg
│  │  ├─ ico_close.svg
│  │  ├─ ico_coupon.svg
│  │  ├─ ico_earlybird.svg
│  │  ├─ ico_event.svg
│  │  ├─ ico_eye_off.svg
│  │  ├─ ico_eye_on.svg
│  │  ├─ ico_google.svg
│  │  ├─ ico_hamburger.svg
│  │  ├─ ico_heart.svg
│  │  ├─ ico_kakao.svg
│  │  ├─ ico_lock.svg
│  │  ├─ ico_naver.svg
│  │  ├─ ico_offline.svg
│  │  ├─ ico_search.svg
│  │  ├─ ico_signature.svg
│  │  ├─ ico_talk.svg
│  │  ├─ ico_thunder.svg
│  │  ├─ ico_user.svg
│  │  └─ ico_video.svg
│  └─ temp
│     ├─ bestclass.jpg
│     ├─ bestloadmap.jpg
│     ├─ bestpick.jpg
│     ├─ choppa.png
│     ├─ class.jpg
│     ├─ event.jpg
│     ├─ event_detail.jpg
│     ├─ free.jpg
│     ├─ lecture.jpg
│     ├─ teacher.jpg
│     ├─ user_level.svg
│     └─ wishlist.jpg
├─ README.md
├─ src
│  └─ app
│     ├─ (auth)
│     │  ├─ layout.js
│     │  └─ mypage
│     │     ├─ account
│     │     │  ├─ additional-info
│     │     │  │  └─ page.js
│     │     │  ├─ edit-profile
│     │     │  │  └─ page.js
│     │     │  └─ withdraw
│     │     │     ├─ page.js
│     │     │     └─ result
│     │     │        └─ page.js
│     │     ├─ components
│     │     │  ├─ EasyLogin.js
│     │     │  ├─ index.js
│     │     │  ├─ MyStatus.js
│     │     │  └─ PasswordConfirm.js
│     │     ├─ dashboard
│     │     │  └─ page.js
│     │     ├─ layout.js
│     │     ├─ learning
│     │     │  ├─ like
│     │     │  │  └─ page.js
│     │     │  ├─ memo
│     │     │  │  └─ page.js
│     │     │  ├─ point
│     │     │  │  └─ page.js
│     │     │  └─ qna
│     │     │     └─ page.js
│     │     ├─ lecture
│     │     │  └─ page.js
│     │     ├─ mypage.module.css
│     │     ├─ notifications
│     │     │  └─ page.js
│     │     └─ page.js
│     ├─ (corporate)
│     │  ├─ components
│     │  │  └─ CorporateStatus.js
│     │  ├─ corporate_menu
│     │  │  ├─ layout.js
│     │  │  └─ personal_inquiry
│     │  │     └─ page.js
│     │  └─ layout.js
│     ├─ (noAuth)
│     │  ├─ auth.module.css
│     │  ├─ components
│     │  │  ├─ AuthAlreadyLink.js
│     │  │  ├─ AuthInfo.js
│     │  │  ├─ AuthInner.js
│     │  │  └─ EasyLogin.js
│     │  ├─ idfind
│     │  │  ├─ page.js
│     │  │  └─ result
│     │  │     └─ page.js
│     │  ├─ layout
│     │  │  └─ AuthLayout.js
│     │  ├─ layout.js
│     │  ├─ login
│     │  │  └─ page.js
│     │  ├─ pwfind
│     │  │  ├─ page.js
│     │  │  └─ result
│     │  │     └─ page.js
│     │  └─ signup
│     │     ├─ form
│     │     │  └─ page.js
│     │     ├─ interest
│     │     │  └─ page.js
│     │     ├─ page.js
│     │     └─ youth
│     │        └─ page.js
│     ├─ (public)
│     │  ├─ class
│     │  │  └─ list
│     │  │     └─ page.js
│     │  ├─ event
│     │  │  ├─ detail
│     │  │  │  └─ page.js
│     │  │  ├─ page.js
│     │  │  └─ winner-detail
│     │  │     └─ page.js
│     │  ├─ layout.js
│     │  ├─ main
│     │  │  ├─ components
│     │  │  │  ├─ FloatingMenu.js
│     │  │  │  ├─ index.js
│     │  │  │  ├─ MainSection.js
│     │  │  │  ├─ MainSectionTitle.js
│     │  │  │  ├─ MainSectionWrapper.js
│     │  │  │  └─ TopBanner.js
│     │  │  ├─ main.module.css
│     │  │  ├─ main.page.js
│     │  │  └─ sections
│     │  │     ├─ BestClassSection.js
│     │  │     ├─ BestPickSection.js
│     │  │     ├─ BestRoadMapSection.js
│     │  │     ├─ BottomBannerSection.js
│     │  │     ├─ CustomClassSection.js
│     │  │     ├─ EventBannerSection.js
│     │  │     ├─ FreeClassSection.js
│     │  │     ├─ HeroSection.js
│     │  │     ├─ index.js
│     │  │     ├─ QuickMenuSection.js
│     │  │     ├─ ReservationSection.js
│     │  │     └─ WishListSection.js
│     │  ├─ support
│     │  │  ├─ faq
│     │  │  │  ├─ components
│     │  │  │  │  ├─ Faq.module.css
│     │  │  │  │  └─ FaqAnswer.js
│     │  │  │  └─ page.js
│     │  │  ├─ layout.js
│     │  │  ├─ notice
│     │  │  │  ├─ detail
│     │  │  │  │  └─ page.js
│     │  │  │  └─ page.js
│     │  │  ├─ partnership
│     │  │  │  └─ page.js
│     │  │  └─ voc
│     │  │     └─ page.js
│     │  └─ terms
│     │     ├─ page.js
│     │     └─ terms.module.css
│     ├─ assets
│     │  ├─ fonts
│     │  │  └─ PretendardVariable.woff2
│     │  ├─ icons
│     │  │  ├─ IcoAlarm.js
│     │  │  ├─ IcoApple.js
│     │  │  ├─ IcoArrowDown.js
│     │  │  ├─ IcoArrowEnd.js
│     │  │  ├─ IcoArrowFirst.js
│     │  │  ├─ IcoArrowLeft.js
│     │  │  ├─ IcoArrowRight.js
│     │  │  ├─ IcoArrowTop.js
│     │  │  ├─ IcoCart.js
│     │  │  ├─ IcoCircleClose.js
│     │  │  ├─ IcoClose.js
│     │  │  ├─ IcoCoupon.js
│     │  │  ├─ IcoEyeOff.js
│     │  │  ├─ IcoEyeOn.js
│     │  │  ├─ IcoGoogle.js
│     │  │  ├─ IcoHamburger.js
│     │  │  ├─ IcoHeart.js
│     │  │  ├─ IcoKakao.js
│     │  │  ├─ IcoLock.js
│     │  │  ├─ IcoNaver.js
│     │  │  ├─ IcoSearch.js
│     │  │  ├─ IcoTalk.js
│     │  │  ├─ IcoThunder.js
│     │  │  ├─ IcoUser.js
│     │  │  ├─ IcoVideo.js
│     │  │  └─ index.js
│     │  ├─ images
│     │  │  └─ choppa.png
│     │  └─ temp
│     │     └─ choppa.png
│     ├─ components
│     │  ├─ Accordion
│     │  │  ├─ Accordion.js
│     │  │  ├─ Accordion.module.css
│     │  │  └─ AccordionContext.js
│     │  ├─ Badge
│     │  │  ├─ Badge.js
│     │  │  └─ Badge.module.css
│     │  ├─ Board
│     │  │  ├─ Board.module.css
│     │  │  └─ BoardView.js
│     │  ├─ BoardFilter
│     │  │  ├─ BoardFilter.js
│     │  │  ├─ BoardFilter.module.css
│     │  │  ├─ BoardFilterInput.js
│     │  │  ├─ BoardFilterSelect.js
│     │  │  └─ index.js
│     │  ├─ Box
│     │  │  ├─ Box.js
│     │  │  └─ Box.module.css
│     │  ├─ Button
│     │  │  ├─ BottomActionGroup.js
│     │  │  ├─ Button.js
│     │  │  └─ Button.module.css
│     │  ├─ Card
│     │  │  ├─ BgCard.js
│     │  │  ├─ Card.js
│     │  │  ├─ Card.module.css
│     │  │  └─ CardContext.js
│     │  ├─ Checkbox
│     │  │  ├─ Checkbox.js
│     │  │  ├─ Checkbox.module.css
│     │  │  └─ CheckboxContext.js
│     │  ├─ CircleProgressBar
│     │  │  ├─ CircleProgressBar.js
│     │  │  └─ CircleProgressBar.module.css
│     │  ├─ DatePicker
│     │  │  ├─ DatePicker.css
│     │  │  └─ DatePicker.js
│     │  ├─ Dialog
│     │  │  ├─ Dialog.js
│     │  │  └─ Dialog.module.css
│     │  ├─ Divider
│     │  │  ├─ Divider.js
│     │  │  └─ Divider.module.css
│     │  ├─ Dropdown
│     │  │  ├─ Dropdown.js
│     │  │  └─ Dropdown.module.css
│     │  ├─ EmptyMessage
│     │  │  ├─ EmptyMessage.js
│     │  │  └─ EmptyMessage.module.css
│     │  ├─ Filter
│     │  │  ├─ Filter.js
│     │  │  └─ Filter.module.css
│     │  ├─ FilterForm
│     │  ├─ FlexBox
│     │  │  ├─ FlexBox.js
│     │  │  ├─ FlexBox.module.css
│     │  │  ├─ FlexInner.js
│     │  │  └─ FlexMainConts.js
│     │  ├─ Form
│     │  │  ├─ FileUpload.js
│     │  │  ├─ FileUpload.module.css
│     │  │  ├─ Form.js
│     │  │  └─ Form.module.css
│     │  ├─ Grid
│     │  │  ├─ Grid.js
│     │  │  └─ Grid.module.css
│     │  ├─ Image
│     │  │  ├─ Image.js
│     │  │  └─ Image.module.css
│     │  ├─ InfoBox
│     │  │  ├─ InfoBox.js
│     │  │  └─ InfoBox.module.css
│     │  ├─ InfoList
│     │  │  ├─ InfoList.js
│     │  │  └─ InfoList.module.css
│     │  ├─ LikeButton
│     │  │  ├─ LikeButton.js
│     │  │  └─ LikeButton.module.css
│     │  ├─ List
│     │  │  ├─ List.js
│     │  │  └─ List.module.css
│     │  ├─ MoreButton
│     │  │  └─ MoreButton.js
│     │  ├─ Pagination
│     │  │  ├─ Pagination.js
│     │  │  └─ Pagination.module.css
│     │  ├─ Popover
│     │  │  ├─ Popover.js
│     │  │  └─ Popover.module.css
│     │  ├─ ProductListFilter
│     │  │  ├─ ProductListFilter.js
│     │  │  └─ ProductListFilter.module.css
│     │  ├─ Radiobox
│     │  │  ├─ Radiobox.js
│     │  │  ├─ Radiobox.module.css
│     │  │  └─ RadioboxContext.js
│     │  ├─ Responsive
│     │  │  └─ Responsive.js
│     │  ├─ Sidebar
│     │  │  ├─ data.js
│     │  │  ├─ Sidebar.js
│     │  │  ├─ Sidebar.module.css
│     │  │  ├─ SidebarContext.js
│     │  │  └─ SidebarItem.js
│     │  ├─ Survey
│     │  │  ├─ index.js
│     │  │  ├─ Survey.js
│     │  │  ├─ Survey.module.css
│     │  │  ├─ SurveyChip.js
│     │  │  ├─ SurveyChipGroup.js
│     │  │  ├─ SurveyContext.js
│     │  │  └─ SurveySection.js
│     │  ├─ Swiper
│     │  │  ├─ EdgeButtonSwiper.js
│     │  │  ├─ GradientMaskSwiper.js
│     │  │  ├─ PaginationSwiper.js
│     │  │  └─ Swiper.css
│     │  ├─ Tab
│     │  │  ├─ Tab.js
│     │  │  └─ Tab.module.css
│     │  ├─ Table
│     │  │  ├─ Table.js
│     │  │  ├─ Table.module.css
│     │  │  └─ TableUtil.js
│     │  ├─ Title
│     │  │  ├─ SectionTitle.js
│     │  │  └─ Title.module.css
│     │  ├─ Toast
│     │  │  ├─ Toast.js
│     │  │  └─ Toast.module.css
│     │  └─ Typography
│     │     ├─ Typography.js
│     │     └─ Typography.module.css
│     ├─ constants
│     │  └─ constants.js
│     ├─ dialog
│     │  ├─ PartnershipView.js
│     │  ├─ PartnershipWrite.js
│     │  ├─ PersonalInquiryView.js
│     │  ├─ PersonalInquiryWrite.js
│     │  ├─ VocView.js
│     │  └─ VocWrite.js
│     ├─ hooks
│     │  ├─ useDevice.js
│     │  ├─ useLoginTest.js
│     │  └─ useMediaQuery.js
│     ├─ layout.js
│     ├─ layouts
│     │  ├─ Container
│     │  │  ├─ Container.js
│     │  │  └─ Container.module.css
│     │  ├─ Footer
│     │  │  ├─ Footer.js
│     │  │  └─ Footer.module.css
│     │  ├─ Gnb
│     │  │  ├─ data.js
│     │  │  ├─ Gnb.js
│     │  │  └─ Gnb.module.css
│     │  ├─ Header
│     │  │  ├─ Header.js
│     │  │  └─ Header.module.css
│     │  ├─ index.js
│     │  ├─ layouts.module.css
│     │  ├─ ResultPageLayout
│     │  │  └─ ResultPageLayout.js
│     │  ├─ SidebarLayout
│     │  │  └─ SidebarLayout.js
│     │  └─ Wrap
│     │     ├─ Wrap.js
│     │     └─ Wrap.module.css
│     ├─ page-management
│     │  ├─ page-management.module.css
│     │  └─ page.js
│     ├─ page.js
│     ├─ styles
│     │  └─ globals.css
│     └─ ui
│        ├─ accordion
│        │  └─ page.js
│        ├─ badge
│        │  └─ page.js
│        ├─ board
│        │  └─ page.js
│        ├─ box
│        │  └─ page.js
│        ├─ button
│        │  └─ page.js
│        ├─ card
│        │  └─ page.js
│        ├─ circle-progress-bar
│        │  └─ page.js
│        ├─ dialog
│        │  └─ page.js
│        ├─ dropdown
│        │  └─ page.js
│        ├─ filter
│        │  └─ page.js
│        ├─ flexBox
│        │  └─ page.js
│        ├─ form
│        │  └─ page.js
│        ├─ grid
│        │  └─ page.js
│        ├─ imagebox
│        │  └─ page.js
│        ├─ infobox
│        │  └─ page.js
│        ├─ infolist
│        │  └─ page.js
│        ├─ list
│        │  └─ page.js
│        ├─ page.js
│        ├─ pagination
│        │  └─ page.js
│        ├─ popover
│        │  └─ page.js
│        ├─ sidebar
│        │  └─ page.js
│        ├─ swiper
│        │  └─ page.js
│        ├─ tab
│        │  └─ page.js
│        ├─ table
│        │  └─ page.js
│        ├─ test
│        │  └─ page.js
│        ├─ toast
│        │  └─ page.js
│        ├─ typography
│        │  └─ page.js
│        └─ ui.module.css
├─ svgr-index-template.js
├─ svgr-template.js
└─ svgr.config.js

```