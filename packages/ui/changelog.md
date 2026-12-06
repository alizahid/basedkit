# Changelog

## 0.7.1 (2026-12-06)

### Features

* add ToggleGroup ([e51178f](https://github.com/alizahid/basedkit/commit/e51178f69a5ee3d9052c461a3d88e745652033a9))

### Bug fixes

* ring a solid NavigationMenu's active item outside its fill ([b280624](https://github.com/alizahid/basedkit/commit/b280624e7c544d257e8df230885a59e10bae0b33))

## 0.7.0 (2026-12-04)

### ⚠ Breaking changes

* Avatar sizes 4 to 9 are removed. Size 1 is now 16px (was 24px) and size 3 is 64px (was 40px). Use className for any other size.
* Card sizes 4 and 5 are removed, and the default size is now 2. Size 1 has md corners, and size 3 has 5 spacing units of padding instead of 6.

### Features

* add anchor to NavigationMenu ([c05902c](https://github.com/alizahid/basedkit/commit/c05902c72436117d130f4b995778c0101b328ac8))
* add variant, highContrast and radius to NavigationMenu ([48b4e80](https://github.com/alizahid/basedkit/commit/48b4e80e012a55dde3f45074d9dd11904e4ce279))
* default hiddenUntilFound on Accordion.Panel ([6cf27a7](https://github.com/alizahid/basedkit/commit/6cf27a795aaebaea48305a9c39ac60e5377b326b))

### Bug fixes

* make nested corners concentric ([4b23134](https://github.com/alizahid/basedkit/commit/4b23134641bbbfc52840a45fe749854a63b871b0))
* space the rows in a NavigationMenu popup ([445d67e](https://github.com/alizahid/basedkit/commit/445d67ebaada92ca3e924a95f9a5ac1095e45550))
* trim Avatar to three sizes ([7b0a756](https://github.com/alizahid/basedkit/commit/7b0a75688dcefaa2e78eeab4d855a41f23b07500))
* trim Card to three sizes ([e5a60f0](https://github.com/alizahid/basedkit/commit/e5a60f0708656c87b7dbcd72798315653d0ccc82))

## 0.6.4 (2026-12-04)

### Features

* add color to command bar items ([dca6795](https://github.com/alizahid/basedkit/commit/dca679581843146fc66486b5b2ed43efb9b5e3b8))

## 0.6.3 (2026-12-04)

### ⚠ Breaking changes

* ChevronDownIcon and ChevronRightIcon are no longer exported. Use CaretDownIcon and CaretRightIcon instead.

### Features

* replace the chevron icons with carets ([2ba6cad](https://github.com/alizahid/basedkit/commit/2ba6cad5bfe1f44cf39bfe78b167e7b05fa45a78))

## 0.6.2 (2026-12-04)

### Features

* add clearable to Combobox.Trigger ([ec7a2dc](https://github.com/alizahid/basedkit/commit/ec7a2dc0d25b7735e2d126eb3d8afa1d34c95b38))

## 0.6.1 (2026-12-04)

### Features

* clear a Combobox.Trigger with a cross or escape ([5d6e9e6](https://github.com/alizahid/basedkit/commit/5d6e9e67e01e7254505e676afb6db3d71bec1ba9))

### Bug fixes

* match the icons in fields to a trigger's ([36b7c0c](https://github.com/alizahid/basedkit/commit/36b7c0c9896c01392dccfda5f058a4f7bb679c42))
* match the text inset of fields and dropdown triggers ([aa01be7](https://github.com/alizahid/basedkit/commit/aa01be76535777b9c210e506964a612cf621eaf3))

## 0.6.0 (2026-12-04)

### Features

* export the icons, with Cross2 renamed to Cross ([60ded41](https://github.com/alizahid/basedkit/commit/60ded41d0b89e802454b5ff5a7d1e4a13ee1efe5))

## 0.5.0 (2026-11-28)

### Features

* add an icon prop to FileField ([62584f6](https://github.com/alizahid/basedkit/commit/62584f693e606442008e62cccf7e0b51001bb3a3))
* add Focusable ([f032245](https://github.com/alizahid/basedkit/commit/f032245afda28d0148667fa7ba5a9044d91b219a))
* add InlineIcon ([d499955](https://github.com/alizahid/basedkit/commit/d499955a8dbf2d3c2db49a0da7538a7c52e1f2f7))
* drop the close button from a toast that never times out ([d5b21e9](https://github.com/alizahid/basedkit/commit/d5b21e99b15418b3894b41b9238a0ea126a2f106))

### Bug fixes

* let a Badge keep its parent's cursor ([47633df](https://github.com/alizahid/basedkit/commit/47633df8455afcb1bf8cbe825733ac7b168de291))
* let a list item grow when its text wraps ([336b97f](https://github.com/alizahid/basedkit/commit/336b97f179ee7daf31b5b989a31a1959e92b7b2c))

## 0.4.6 (2026-11-28)

### ⚠ Breaking changes

* the ref of a NumberField or an OTPField is the input, not the wrapper. The ref of a FileField is a FileFieldHandle, not the input, so react-hook-form's register no longer works on it; use Controller.

### Features

* pass refs through to the control a form library focuses ([f1b5485](https://github.com/alizahid/basedkit/commit/f1b54858adfff119d37a8d928c955a1cef6a9364))

### Bug fixes

* draw the Slider's focus ring on the thumb's edge ([bb27dc4](https://github.com/alizahid/basedkit/commit/bb27dc4c2d98300facb86df531b7df7c0a0d5a6a))

## 0.4.5 (2026-11-28)

### ⚠ Breaking changes

* the text of an empty field is the placeholder prop; children is removed.

### Features

* validate FileField drops and take a placeholder ([f9c1e7d](https://github.com/alizahid/basedkit/commit/f9c1e7df00542586b13218654a7d82e5e0dc56f8))

## 0.4.4 (2026-11-28)

### Bug fixes

* drop a ghost Table's last line at the bottom of an Inset ([dfeb05a](https://github.com/alizahid/basedkit/commit/dfeb05a06e8f1c0ac560e7be447278b6eee0af1f))

## 0.4.3 (2026-11-27)

### Features

* lay out Drawer.Content as a flex column ([f52a705](https://github.com/alizahid/basedkit/commit/f52a7051847fa275c6b0e235860e920ad70c0410))
* make links in a Callout high contrast by default ([4dd379c](https://github.com/alizahid/basedkit/commit/4dd379cb9bd4160236e86942d5ed33b920770a8d))

### Bug fixes

* let an Inset reach the edges of a Drawer ([9104873](https://github.com/alizahid/basedkit/commit/910487374b988f9cc9ac3e3514ebbeece83e03a8))

## 0.4.2 (2026-11-27)

### Features

* add align to Table.Root and Table.Row ([cc98792](https://github.com/alizahid/basedkit/commit/cc9879297e80ccbcc7310496a04d2bd054796762))

### Bug fixes

* hide the popup of a Select with no items ([aed61c0](https://github.com/alizahid/basedkit/commit/aed61c066800cccc640e26fe2b35ad86bc2a9c8e))

## 0.4.1 (2026-11-27)

### Features

* add a footer slot to Combobox.Content ([33b8c39](https://github.com/alizahid/basedkit/commit/33b8c399b3b9ee0386927f376e2c8a2749c580e6))

## 0.4.0 (2026-11-27)

### Features

* add Overlay and LoadingOverlay ([0e93b29](https://github.com/alizahid/basedkit/commit/0e93b29a5894dc5afaeae8c03886dd6ed2bb8f42))

## 0.3.3 (2026-11-27)

### Features

* give the Drawer a fixed radius and a radius prop ([a683460](https://github.com/alizahid/basedkit/commit/a683460d86343b49bd68902b1bb85609f91c1ee5))
* round a Toolbar's controls to follow its corners ([9397ee6](https://github.com/alizahid/basedkit/commit/9397ee6f3366ee02bc3e547939a48d06f409dc3f))

### Bug fixes

* keep the Avatar square when a flex row stretches it ([4519562](https://github.com/alizahid/basedkit/commit/45195629e19afda510a3ac8515f6bd8a88f37093))

## 0.3.2 (2026-11-18)

### Features

* add side, align and sideOffset to the remaining popups ([3ced7ee](https://github.com/alizahid/basedkit/commit/3ced7eebb4efc54527ec99f8ef68547c3f1ebdbb))
* centre the Stepper's content at the width of its steps ([6de3c2f](https://github.com/alizahid/basedkit/commit/6de3c2f9f31e817ba9899018ef0f9713ea9e3098))
* color the Stepper's focus rings like their steps ([c9a2682](https://github.com/alizahid/basedkit/commit/c9a2682ca7bb035e95867f892297e20d5cb1a859))

### Bug fixes

* draw button, trigger and card focus rings above their content ([69f478f](https://github.com/alizahid/basedkit/commit/69f478f88ec5e1fc5da9173819ec98afc341054d))

## 0.3.1 (2026-11-18)

### Features

* cap the Stepper's lines and scroll its row sideways ([a8ea678](https://github.com/alizahid/basedkit/commit/a8ea6783bdd291c2f8d1d1d444a0660c81a9ae35))
* keep a step's number when completedIcon is null ([37867c2](https://github.com/alizahid/basedkit/commit/37867c20f1a8a341b39190647ff78a80090b1339))
* make the active step solid and completed steps green ([36f96d2](https://github.com/alizahid/basedkit/commit/36f96d23bff2172937708bda936a903955216d4b))
* open Tabs, TabNav and Stepper rows at their active item ([3dcaf1b](https://github.com/alizahid/basedkit/commit/3dcaf1be471af9dd7cfc65599ac7d7ec06944af0))
* scroll Tabs and TabNav sideways when they don't fit ([15fc96a](https://github.com/alizahid/basedkit/commit/15fc96ae5921dc65147846bbc8ca0d6329b1dd20))
* size the input beside chips to its placeholder ([32c9d4a](https://github.com/alizahid/basedkit/commit/32c9d4a744380ac5ffe778a887197b37399ccb9a))

### Bug fixes

* draw focus rings as shadows so their edges stay sharp ([7898908](https://github.com/alizahid/basedkit/commit/789890801f9a60d0a2258dcbaa293a701bab510d))
* give the Stepper's focus ring the same room on every side ([d4dcb9d](https://github.com/alizahid/basedkit/commit/d4dcb9d7f1f7ac8e1e0aa09728fad125a86b5e60))
* keep a focus indicator in forced colors where the ring is a shadow ([f0fe223](https://github.com/alizahid/basedkit/commit/f0fe22315c24388bd6d326c1c468eb8054c96dc6))

## 0.3.0 (2026-11-18)

### Features

* add a solid variant to CommandBar and tighten its insets ([682a122](https://github.com/alizahid/basedkit/commit/682a122129b28e8c113f74de40c8518e25e76f79))
* add sizes to Kbd ([fcec117](https://github.com/alizahid/basedkit/commit/fcec117a2c7dda169f2bf7ac1b73005bab7d7491))
* add Stepper ([b769942](https://github.com/alizahid/basedkit/commit/b76994281addd02fd0c2adec5ad5c04d2c19ba9a))
* add TagsField ([ab212fe](https://github.com/alizahid/basedkit/commit/ab212fe7a7f48616fb7bf80563d9adaf3c5487bd))
* let Spinner take its color and any size from its surroundings ([0299c69](https://github.com/alizahid/basedkit/commit/0299c698e4b28e60d756d657c37b7449b54c50f5))
* round nested elements less than what holds them ([77c0169](https://github.com/alizahid/basedkit/commit/77c016966ac738625ae7d8dbbc9bcc320ccf23d2))
* tighten Field and shrink its hint and error ([68eb020](https://github.com/alizahid/basedkit/commit/68eb0206f147939fa69fd40b17cc5196332cbdb6))

### Bug fixes

* give the ghost accordion's focus ring room around the text ([4cc94c6](https://github.com/alizahid/basedkit/commit/4cc94c6180d15628184b2f417bd517c0e5096246))

## 0.2.2 (2026-11-18)

### Reverts

* leave button icon spacing to the consumer ([1cc615d](https://github.com/alizahid/basedkit/commit/1cc615d5129c18e26eeb7e2d0dadba1246cf5fb9))

## 0.2.1 (2026-11-18)

### Features

* add a radius prop to Toast ([2a03a35](https://github.com/alizahid/basedkit/commit/2a03a3545815adc90aa063f3b3959509a5e9d26f))
* clear DateField and FileField with escape ([4678033](https://github.com/alizahid/basedkit/commit/467803317d3fbc7b854616514e97890bf04c6381))
* tint the ring of solid toasts ([12317e0](https://github.com/alizahid/basedkit/commit/12317e081dc33e5aef8adb4089d465c87511b88c))

### Bug fixes

* size the calendar's month arrows ([5500b5b](https://github.com/alizahid/basedkit/commit/5500b5bfcf2f7cf4b10680cca6e154aa2677ee99))

## 0.2.0 (2026-11-18)

### Features

* add a clear button to DateField and size its calendar to fit ([69caf32](https://github.com/alizahid/basedkit/commit/69caf324769c3ea5d3f721c8bd722a40ba6e4b0e))
* add a radius prop to BaseProvider ([73a6d2c](https://github.com/alizahid/basedkit/commit/73a6d2c3a90faf5f0d741e59b941608b1aebae10))
* sit button icons closer to the edge ([c6f7a12](https://github.com/alizahid/basedkit/commit/c6f7a120c676acea5753fd91ce8a781d8b212a98))

### Bug fixes

* fill the screen under safari's bars on ios ([26362af](https://github.com/alizahid/basedkit/commit/26362afc2127207d93ac0005e21ffc89ea2dfeaf))
* give Badge the default cursor ([ab00979](https://github.com/alizahid/basedkit/commit/ab00979fc5bc2f95c6b7312e8b9cf66e51fe3b7d))
* match radix's radius steps on controls and popups ([6cf6547](https://github.com/alizahid/basedkit/commit/6cf65477c022e1e6f783d605ab74210edad8f096))

## 0.1.0 (2026-11-18)

### Features

* add Accordion ([3ea944f](https://github.com/alizahid/base-ui/commit/3ea944faa932423046e6c9e1a9c4d0bee81d629f))
* add Autocomplete and CommandBar ([053bd2b](https://github.com/alizahid/base-ui/commit/053bd2baec26810895d72043b5d29e8291478561))
* add Avatar ([6558c03](https://github.com/alizahid/base-ui/commit/6558c0362b49e36c95e17713ebc30d47d26ce05c))
* add Avatar radius ([e26ab29](https://github.com/alizahid/base-ui/commit/e26ab2900e39a3ba0a6d0cca4d2b930ab891ee32))
* add Badge ([ab0e2f5](https://github.com/alizahid/base-ui/commit/ab0e2f57bc8cda1b2eab51b0c15db59d51153f58))
* add Callout ([4b22760](https://github.com/alizahid/base-ui/commit/4b2276086ce06aed4dafaf95cf746d0eb91edd41))
* add Card ([4fb89d8](https://github.com/alizahid/base-ui/commit/4fb89d8d2d35e46919a1cd2acebf63e7d442e028))
* add Combobox ([2bc484e](https://github.com/alizahid/base-ui/commit/2bc484ebfcaf260215da119b214d1e5ef4545a7f))
* add DataList ([11a72eb](https://github.com/alizahid/base-ui/commit/11a72ebfcd7c18105acf0312461f95f88ca87aa7))
* add DateField ([f19bad1](https://github.com/alizahid/base-ui/commit/f19bad11b3d7cab9a7381a837b54d9c34ac3e424))
* add Dialog and AlertDialog ([d30d52e](https://github.com/alizahid/base-ui/commit/d30d52e393b46a159ec5cc40d1a767c28c41219a))
* add Drawer ([c6a7cdd](https://github.com/alizahid/base-ui/commit/c6a7cddec653a400985ebe853f40901e1a7fa88f))
* add DropdownMenu ([c00cdb6](https://github.com/alizahid/base-ui/commit/c00cdb61f6fa9329ea8c9e949cec07041a2a9ced))
* add FileField ([a3a2d60](https://github.com/alizahid/base-ui/commit/a3a2d60841a32b0d85c37d4b891b8a2f7cd1e6b2))
* add high contrast and gray color options ([35a7830](https://github.com/alizahid/base-ui/commit/35a7830c674f1a0c393aa90dfc58ca33b9c01806))
* add IconButton ([e52e95e](https://github.com/alizahid/base-ui/commit/e52e95e365d5dbcfac4744e47a794b4bf2b2ab2e))
* add Inset ([19198d5](https://github.com/alizahid/base-ui/commit/19198d54bdd689c3c47c76d9e41340fdf415d36d))
* add Kbd ([c4be3df](https://github.com/alizahid/base-ui/commit/c4be3dfa609b208e9267ea34cd89fed930b5cdb5))
* add Link ([a731b19](https://github.com/alizahid/base-ui/commit/a731b19105edbbbc2afc93572f514ce3efc0a17b))
* add NavigationMenu ([4d3111f](https://github.com/alizahid/base-ui/commit/4d3111f3594bc44878a20b2a76b3ffa3b2ae9a04))
* add NumberField and OTPField ([c7dc7f9](https://github.com/alizahid/base-ui/commit/c7dc7f9b826012a535e9b45a205775f42a1204a7))
* add PhoneField ([cd608fe](https://github.com/alizahid/base-ui/commit/cd608fef528f61f2d1e1af926cbbb2e53b699835))
* add Progress ([bba34be](https://github.com/alizahid/base-ui/commit/bba34bebdccbce3779bc480c86e0e483e1f1e3c9))
* add Radio and Checkbox ([7f050c4](https://github.com/alizahid/base-ui/commit/7f050c47ab1315401732168443c56e07f982bf70))
* add reset.css and prefix theme tokens with --ui- ([3276772](https://github.com/alizahid/base-ui/commit/327677284571c7f60f83ed14ee6c03f7e056d285))
* add ScrollArea ([08d369d](https://github.com/alizahid/base-ui/commit/08d369dc284303387b8db98c2d5cc383fa7c61b3))
* add SegmentedControl ([777ba62](https://github.com/alizahid/base-ui/commit/777ba62be5fac7345eab4e569820aaf9eef2fa6f))
* add Select ([3c0f995](https://github.com/alizahid/base-ui/commit/3c0f9955b51e015124f07ce18fb644eab2765b54))
* add Separator ([ebbaeda](https://github.com/alizahid/base-ui/commit/ebbaeda91f796b29a01e746200b10c8f2da996b3))
* add Skeleton ([b7e4fbf](https://github.com/alizahid/base-ui/commit/b7e4fbf77c3b8d3afa982dd3020b4299d81d5d47))
* add Slider ([8f3b866](https://github.com/alizahid/base-ui/commit/8f3b866e3d543c7c2c1e508be630ff36de32715b))
* add Slot ([5e176e1](https://github.com/alizahid/base-ui/commit/5e176e13ce7c81e053f6fbf45beaf45d7d619f33))
* add Switch ([c520215](https://github.com/alizahid/base-ui/commit/c520215de61608118b6c74f2b9e947c6aaaedb67))
* add Table ([b0e274b](https://github.com/alizahid/base-ui/commit/b0e274b1e76e78695b2f9aba252947703abe5413))
* add TabNav ([0e2b774](https://github.com/alizahid/base-ui/commit/0e2b7749b89622019d8e1c2a447fe89357d3371d))
* add Tabs ([54b0c16](https://github.com/alizahid/base-ui/commit/54b0c1620dbaff71ccc2d70069fd7ff227cce63a))
* add TextArea ([1e38c28](https://github.com/alizahid/base-ui/commit/1e38c28ff363ef5c9dd3db128f0f5dd050cee259))
* add TextField ([6185fc0](https://github.com/alizahid/base-ui/commit/6185fc068364900813447d8adc3426fab536fc02))
* add Toast ([d8a3b0c](https://github.com/alizahid/base-ui/commit/d8a3b0ce2628dcb97dbee0775e37960e996e5e3b))
* add Toolbar ([3357da8](https://github.com/alizahid/base-ui/commit/3357da8ec916a3fb498b4446abee0fdb6320bcab))
* add Tooltip, Popover and HoverCard ([9af08cb](https://github.com/alizahid/base-ui/commit/9af08cb17cde25a3649c6e47734d2134c138b0c9))
* add useCopy, useLocalState and useRefs hooks ([1e8492b](https://github.com/alizahid/base-ui/commit/1e8492b31306f7d436aa8498fe738e2c3d001b5e))

### Bug fixes

* keep Select popup covering the trigger's far edge ([e997cdd](https://github.com/alizahid/base-ui/commit/e997cddc1afed7456a757a8bfbb551c82b1c47f7))
* pin Drawer to its edge in right-to-left layouts ([6853104](https://github.com/alizahid/base-ui/commit/6853104e7e09a16d0816c8a4dcf3b429abbf082e))
