## [1.16.3](https://github.com/mywill/YetAnotherGitGui/compare/v1.16.2...v1.16.3) (2026-12-19)


### Bug Fixes

* **tags:** updated the tags up to make the filter a bit more clear ([e8c8e89](https://github.com/mywill/YetAnotherGitGui/commit/e8c8e893740ffa6611bb53f629a3969b01bee520))

## [1.16.2](https://github.com/mywill/YetAnotherGitGui/compare/v1.16.1...v1.16.2) (2026-10-30)


### Bug Fixes

* **drag:** issue where the resizer was only working with keyboard it willnow work with the mouse ([79aa98f](https://github.com/mywill/YetAnotherGitGui/commit/79aa98fbffec915b54951e021e24bbf37d6af4ba))

## [1.16.1](https://github.com/mywill/YetAnotherGitGui/compare/v1.16.0...v1.16.1) (2026-09-09)


### Bug Fixes

* versions ([65183cb](https://github.com/mywill/YetAnotherGitGui/commit/65183cbc0aa63b0b3ffab4ff659e57823885952c))

# [1.16.0](https://github.com/mywill/YetAnotherGitGui/compare/v1.15.1...v1.16.0) (2026-09-03)


### Features

* added a easy keyboard swap for tabs ([3ac9b08](https://github.com/mywill/YetAnotherGitGui/commit/3ac9b0879f5135e471a7c7880d16d0887ebf7700))

## [1.15.1](https://github.com/mywill/YetAnotherGitGui/compare/v1.15.0...v1.15.1) (2026-08-26)


### Bug Fixes

* seperated out ts solo dependabot group to prevent update ([49721e0](https://github.com/mywill/YetAnotherGitGui/commit/49721e03de51b70ce0b1b456a8eaa6d06b138654))

# [1.15.0](https://github.com/mywill/YetAnotherGitGui/compare/v1.14.0...v1.15.0) (2026-07-17)


### Features

* added a new tab to help managing worktrees ([19de26e](https://github.com/mywill/YetAnotherGitGui/commit/19de26eea04ee1340435f1f44086fab0f69ac7e4))
* added new setting to turn on and off some tabs ([bd209b3](https://github.com/mywill/YetAnotherGitGui/commit/bd209b34b36290e2286bfb64a1ccfdac508d9dbb))

# [1.14.0](https://github.com/mywill/YetAnotherGitGui/compare/v1.13.4...v1.14.0) (2026-07-09)


### Bug Fixes

* fixed for fallow warn ([b3f9630](https://github.com/mywill/YetAnotherGitGui/commit/b3f96302697949a5f13a3a3ac44ec33c67b2b0a1))


### Features

* added right click option to copy branch and tag names ([a96c057](https://github.com/mywill/YetAnotherGitGui/commit/a96c0571c50664aa57102afa552417260b99c175))

## [1.13.4](https://github.com/mywill/YetAnotherGitGui/compare/v1.13.3...v1.13.4) (2026-07-09)


### Bug Fixes

* added a reset to defaults incase something odd happens with the window resizes ([1c98fe4](https://github.com/mywill/YetAnotherGitGui/commit/1c98fe4e16f812678d0d1141db99fbedcede9c01))

## [1.13.3](https://github.com/mywill/YetAnotherGitGui/compare/v1.13.2...v1.13.3) (2026-06-19)


### Bug Fixes

* updated overflow logic for the graph to attempt to make sure you can always see the graph when needed ([dd74167](https://github.com/mywill/YetAnotherGitGui/commit/dd74167db4421cafbf22e963569e179e6b529168))

## [1.13.2](https://github.com/mywill/YetAnotherGitGui/compare/v1.13.1...v1.13.2) (2026-06-18)


### Bug Fixes

* updated repo path to have a hover effect so you can see the full path if it is to long and truncates ([79d0cbf](https://github.com/mywill/YetAnotherGitGui/commit/79d0cbfdc90e0c160b1cad0047f22cd2f0d73a27))
* updated to lazy load some of the other tabs to improve load speed and updated to have loading states for that ([0584e63](https://github.com/mywill/YetAnotherGitGui/commit/0584e6380214e07e5e24946de81f0f06c3a020fd))
* updated to populate the canical path when using relative on the CLI and you didnt get to a git repo folder ([a95e1d9](https://github.com/mywill/YetAnotherGitGui/commit/a95e1d941103639744ac6eefaf9e03439499694b))

## [1.13.1](https://github.com/mywill/YetAnotherGitGui/compare/v1.13.0...v1.13.1) (2026-06-11)


### Bug Fixes

* formatting issues ([0ab9d99](https://github.com/mywill/YetAnotherGitGui/commit/0ab9d993a4d1efa19231167229a3c696767f8bc9))
* git2 update broke some of the APIs had to add .ok()s to convert back to optionals ([05b9c80](https://github.com/mywill/YetAnotherGitGui/commit/05b9c801320b29f2d4531faa79db1a56c818c661))

# [1.13.0](https://github.com/mywill/YetAnotherGitGui/compare/v1.12.0...v1.13.0) (2026-05-25)


### Features

* added a abort and continue button to warning when your in conflict mode for most used flows ([7996bb3](https://github.com/mywill/YetAnotherGitGui/commit/7996bb37e2f7fc5aedd2d0902147c22ae5f7bfa1))
* added a cleanup view and added assesory methods for handy cleanup like branch prunes and stash drops ([d9f85be](https://github.com/mywill/YetAnotherGitGui/commit/d9f85be63b3f5d39c2621a5218d1cc6bfa2ef0a2))
* added proper logging and help menus to help users with any issues the have ([03b15d0](https://github.com/mywill/YetAnotherGitGui/commit/03b15d0cdfaa82962e8d35b01a2e0c792d001b95))
* added the ability to create branches from the quick swap menu ([16726c0](https://github.com/mywill/YetAnotherGitGui/commit/16726c01b07ee193f0e74f6264502c604a999abd))

# [1.12.0](https://github.com/mywill/YetAnotherGitGui/compare/v1.11.0...v1.12.0) (2026-05-15)


### Features

* Added notifications for new versions on launch and updated update flow in general ([b4c1bd8](https://github.com/mywill/YetAnotherGitGui/commit/b4c1bd8754bd5f6bfde04f4f423b816f8b97182a))

# [1.11.0](https://github.com/mywill/YetAnotherGitGui/compare/v1.10.2...v1.11.0) (2026-05-12)


### Bug Fixes

*  issue with multi select now works ([d9829ea](https://github.com/mywill/YetAnotherGitGui/commit/d9829ea478dec34bbb3a9429ff2b009571945a7b))
* test fix ([316b06f](https://github.com/mywill/YetAnotherGitGui/commit/316b06f8ae2be1adc88ceaf05abe43926d21499b))


### Features

* first pass at the UI redesign ([f509c37](https://github.com/mywill/YetAnotherGitGui/commit/f509c37c9ea0d854695e097fc1631f8c99f0a754))
* fixed the delete flow and updated it to support multiple files to be deleted at a time ([c61b630](https://github.com/mywill/YetAnotherGitGui/commit/c61b630b628198ea13270205f37e0bc629fbc175))

## [1.10.2](https://github.com/mywill/YetAnotherGitGui/compare/v1.10.1...v1.10.2) (2026-05-03)


### Bug Fixes

* missed file in last merge ([5f4f4a2](https://github.com/mywill/YetAnotherGitGui/commit/5f4f4a2124d61a739224536d7b240364450f1d45))

## [1.10.1](https://github.com/mywill/YetAnotherGitGui/compare/v1.10.0...v1.10.1) (2026-04-11)


### Bug Fixes

* updated to fix some performance issues with larger files and repos should just generally run a bit faster now ([9864b92](https://github.com/mywill/YetAnotherGitGui/commit/9864b92a0ba76245db30915508c2f5e81f4eb077))

# [1.10.0](https://github.com/mywill/YetAnotherGitGui/compare/v1.9.0...v1.10.0) (2026-04-09)


### Features

* added a view for merge conflicts so you can see some information ([3e3a15b](https://github.com/mywill/YetAnotherGitGui/commit/3e3a15bc3bc29a92f08c64623188348c7d5bc766))

# [1.9.0](https://github.com/mywill/YetAnotherGitGui/compare/v1.8.2...v1.9.0) (2026-03-29)


### Features

* added a basic terminal so you can quickly run commands when needed ([359b7fd](https://github.com/mywill/YetAnotherGitGui/commit/359b7fd016ce840e540e69927bb07bf4deed5546))

## [1.8.2](https://github.com/mywill/YetAnotherGitGui/compare/v1.8.1...v1.8.2) (2026-03-16)


### Bug Fixes

* Updated to better handle an empty repo ([01483f8](https://github.com/mywill/YetAnotherGitGui/commit/01483f87b410dc8d3464c5e6c98e0e4ebdbf7237))

## [1.8.1](https://github.com/mywill/YetAnotherGitGui/compare/v1.8.0...v1.8.1) (2026-03-15)


### Bug Fixes

* fix some context menu behavior that broke with the refactor ([e12084a](https://github.com/mywill/YetAnotherGitGui/commit/e12084a866514f1b8d67f56b7c86b2c24b7bcf5a))
* Update to the file selection logic to work more consistant with keybinds and mouse interactions ([33c2eaa](https://github.com/mywill/YetAnotherGitGui/commit/33c2eaa39ca93e650789d03bf5d5b572e9c9299e))
* updated for edge case where the graph would not render correctly for some branch sources ([28160a9](https://github.com/mywill/YetAnotherGitGui/commit/28160a9a20f950023a6af8425588438703887058))
* updated so long commit messages will still show files and the full message in history view ([fa90730](https://github.com/mywill/YetAnotherGitGui/commit/fa90730e8ab0a102b85e5bdd5d9f97808710d01a))
* updated to show the correct keybind reguardless of OS ([214b4ba](https://github.com/mywill/YetAnotherGitGui/commit/214b4ba54b2bc82ca81cbaceb76d196ab8d73b5f))

# [1.8.0](https://github.com/mywill/YetAnotherGitGui/compare/v1.7.0...v1.8.0) (2026-03-11)


### Bug Fixes

*  Updated the line hunk staging to better highligh multiple lines ([f1cc736](https://github.com/mywill/YetAnotherGitGui/commit/f1cc73660bf089939b73cb525dc0a7ec197d7657))
* fixed scroll in the graph view ([d63ac82](https://github.com/mywill/YetAnotherGitGui/commit/d63ac824eb21bc6e3544b7e95fbd939749cc5ceb))
* Updated colors for better WCAG compliance making them easier to read for everyone. ([38dd07c](https://github.com/mywill/YetAnotherGitGui/commit/38dd07c2679e56d29d4ca219850cba4a93af32a5))
* Updated the history graph to properly work with keyboard navigation ([d7a809c](https://github.com/mywill/YetAnotherGitGui/commit/d7a809c21c58fa203c2f4341aa7e5fa2cd4bb6aa))


### Features

* Added a search feature accesible via control k or the search button.  Allows users to search across multiple fields ([7a199d6](https://github.com/mywill/YetAnotherGitGui/commit/7a199d68cddb3aa9cc865a714fb45b30b1f0f589))

# [1.7.0](https://github.com/mywill/YetAnotherGitGui/compare/v1.6.3...v1.7.0) (2026-03-08)


### Bug Fixes

* added merge state awarness to tell the user when they are in the middle of a merge. ([38ba72e](https://github.com/mywill/YetAnotherGitGui/commit/38ba72ebebb70293563bd8bb1f9e26369cd15295))


### Features

* Added in basic keyboard Navigation to make things a bit easier to use.  Can now use delete to unstage or delete files in status and space or enter to stage or unstage files and navigate with arrow keys. ([c92c5c9](https://github.com/mywill/YetAnotherGitGui/commit/c92c5c9f54c611824a7cd9681045c95bc8c861c7))

## [1.6.3](https://github.com/mywill/YetAnotherGitGui/compare/v1.6.2...v1.6.3) (2026-03-05)


### Bug Fixes

* update for the apple cli to better handle some edge cases ([217a87d](https://github.com/mywill/YetAnotherGitGui/commit/217a87dab40655fb5b83b7d0b7f88607ebe66994))

## [1.6.2](https://github.com/mywill/YetAnotherGitGui/compare/v1.6.1...v1.6.2) (2026-03-04)


### Bug Fixes

* fix for the button alignment on linux ([0f5a907](https://github.com/mywill/YetAnotherGitGui/commit/0f5a90786a3eb96a9059b401c109e190a8b54223))
* updated the tabs for the main views to better identify the current view ([79e5ec0](https://github.com/mywill/YetAnotherGitGui/commit/79e5ec041ac0db03928bfdd33cbebf8d0d0f73b6))

## [1.6.1](https://github.com/mywill/YetAnotherGitGui/compare/v1.6.0...v1.6.1) (2026-03-01)


### Bug Fixes

* updated to better handle large files showing part of the file to avoid memory issues ([696da52](https://github.com/mywill/YetAnotherGitGui/commit/696da5247c1945490968fa258ac77d6ba68f97c3))

# [1.6.0](https://github.com/mywill/YetAnotherGitGui/compare/v1.5.1...v1.6.0) (2026-02-28)


### Bug Fixes

* fixed issue with delete on mac and linux ([39d5678](https://github.com/mywill/YetAnotherGitGui/commit/39d56780b937cbc4cb7dfc4def17827f3e33bcd5))
* Updated the graph to better render larger repos and properly handle branching ([f7a3657](https://github.com/mywill/YetAnotherGitGui/commit/f7a3657a03591c9a057254705998369b5017cd24))


### Features

* hover over effect added to the files in status view to show the full file path ([5f463b7](https://github.com/mywill/YetAnotherGitGui/commit/5f463b7250aa53fcf24c677a39e643ba04aeca95))

## [1.5.1](https://github.com/mywill/YetAnotherGitGui/compare/v1.5.0...v1.5.1) (2026-02-22)


### Bug Fixes

* update to better support mac auto update. You may need to reinstall cli on macs ([4547f69](https://github.com/mywill/YetAnotherGitGui/commit/4547f692c35f22b29bf574ea165da9ff5e1a7b01))

# [1.5.0](https://github.com/mywill/YetAnotherGitGui/compare/v1.4.6...v1.5.0) (2026-02-22)


### Features

* added new landing screen for when opening a non git folder or launching via the icon it allows you to use the menu and open a repository with the fileexporer or by path. ([efdf00b](https://github.com/mywill/YetAnotherGitGui/commit/efdf00be7798ed5bd92bd56250db3d490887d2a5))

## [1.4.6](https://github.com/mywill/YetAnotherGitGui/compare/v1.4.5...v1.4.6) (2026-02-21)


### Bug Fixes

* missed file.. ([ed6f24e](https://github.com/mywill/YetAnotherGitGui/commit/ed6f24e17b5bef11e78dc8165616369c00590cda))
* Updated to log out failures for the updater to help with debugging on other systems ([b9426e5](https://github.com/mywill/YetAnotherGitGui/commit/b9426e50f5b295550f7ea0d888ff1d09974a0233))

## [1.4.5](https://github.com/mywill/YetAnotherGitGui/compare/v1.4.4...v1.4.5) (2026-02-20)


### Bug Fixes

* Updated how the up to date message show ([41f3538](https://github.com/mywill/YetAnotherGitGui/commit/41f3538a722ded5f7cb420274eb09150200802dd))
* Updated to correctly open the release link in the users browser. ([5707730](https://github.com/mywill/YetAnotherGitGui/commit/57077307e9083fcbbce85a415461b808cf8758f3))
* Updated update dialog to fix text ([317f211](https://github.com/mywill/YetAnotherGitGui/commit/317f2111ad49e7ee54556d35bcc516418986e289))

## [1.4.4](https://github.com/mywill/YetAnotherGitGui/compare/v1.4.3...v1.4.4) (2026-02-20)


### Bug Fixes

* hopefully last fix for auto update ([cbe46a6](https://github.com/mywill/YetAnotherGitGui/commit/cbe46a6f64531bb91e36616b12183ba84a5f0e5c))
* i lied one more try ([93917b5](https://github.com/mywill/YetAnotherGitGui/commit/93917b5ab8e1fbe91d26f9be0eeb8db2db10dae3))
* last attempt.. ([d95f3eb](https://github.com/mywill/YetAnotherGitGui/commit/d95f3ebbd8d308b1837c171506146c221560a989))
* more auto update related fixes ([0a30e30](https://github.com/mywill/YetAnotherGitGui/commit/0a30e304da23398cecebb9f5bca65bb9971ed897))

## [1.4.3](https://github.com/mywill/YetAnotherGitGui/compare/v1.4.2...v1.4.3) (2026-02-19)


### Bug Fixes

* more release updates... ([52557a1](https://github.com/mywill/YetAnotherGitGui/commit/52557a1c89b99bbb6a0198e616d87210eb86c6f9))

## [1.4.2](https://github.com/mywill/YetAnotherGitGui/compare/v1.4.1...v1.4.2) (2026-02-19)


### Bug Fixes

* more updates for auto update ([2217ee3](https://github.com/mywill/YetAnotherGitGui/commit/2217ee3c10f8b086dcf4e9695e6be2535c69eaa0))

## [1.4.1](https://github.com/mywill/YetAnotherGitGui/compare/v1.4.0...v1.4.1) (2026-02-19)


### Bug Fixes

* updated to the correct public key ([d36d66d](https://github.com/mywill/YetAnotherGitGui/commit/d36d66d7891657aad63c6d1d1060c1194fc302d3))

# [1.4.0](https://github.com/mywill/YetAnotherGitGui/compare/v1.3.0...v1.4.0) (2026-02-19)


### Bug Fixes

* turned on spellcheck for the OS's that support it. ([1fc486d](https://github.com/mywill/YetAnotherGitGui/commit/1fc486d52c3288b1807462eff5f4a171a57f6113))


### Features

* added the ability to revert files and commits. ([5fb6b03](https://github.com/mywill/YetAnotherGitGui/commit/5fb6b036291de68fc6ce2bf263e2f8c122f2946b))
* added tuari plugin-updater for auto updates on OS where supported. ([def9d37](https://github.com/mywill/YetAnotherGitGui/commit/def9d37f95b1a477c360fcc91dedd2f73a157010))

# [1.3.0](https://github.com/mywill/YetAnotherGitGui/compare/v1.2.1...v1.3.0) (2026-02-15)


### Bug Fixes

* linting issues ([2f9bf54](https://github.com/mywill/YetAnotherGitGui/commit/2f9bf548be7cb710faeeb4d7d9eac9ba547dcd08))
* Updated the mac os install to CLI option.  We now provide an easy un install in the settings dropdown and an about window that the user can view (this prevents the menue from  being empty ever) The install process also got more informitave. ([dcf4958](https://github.com/mywill/YetAnotherGitGui/commit/dcf4958ba67d7dfb11d23d8f1374198882af0871))
* Updated to not block the terminal when launched And to log crashes to a log file when needed. ([0ad1588](https://github.com/mywill/YetAnotherGitGui/commit/0ad1588f46283d8a134aae3a52b736426764d9ad))


### Features

* Added the abbility to discard hunks and lines from hunks in the status view ([658eef2](https://github.com/mywill/YetAnotherGitGui/commit/658eef2aa2d4fa38325a8b4216d5b539dc46e468))

## [1.2.1](https://github.com/mywill/YetAnotherGitGui/compare/v1.2.0...v1.2.1) (2026-02-14)


### Bug Fixes

* Update for MacOS crash on launch ([b39a939](https://github.com/mywill/YetAnotherGitGui/commit/b39a93971ee7a99bb10eba206b21c7a7ddea33e7))

# [1.2.0](https://github.com/mywill/YetAnotherGitGui/compare/v1.1.3...v1.2.0) (2026-02-14)


### Features

* Added a copy submenu to copy file paths ([27012fd](https://github.com/mywill/YetAnotherGitGui/commit/27012fdf89fec8f7f37facd17d04eef1c141a16a))

## [1.1.3](https://github.com/mywill/YetAnotherGitGui/compare/v1.1.2...v1.1.3) (2026-02-13)


### Bug Fixes

* updated ci for macs ([464fe34](https://github.com/mywill/YetAnotherGitGui/commit/464fe340bc207ece38a492282fa75b1f7defc986))

## [1.1.2](https://github.com/mywill/YetAnotherGitGui/compare/v1.1.1...v1.1.2) (2026-02-13)


### Bug Fixes

* tauri versions ([6bd1a4a](https://github.com/mywill/YetAnotherGitGui/commit/6bd1a4a007b14dc16a17b101d6d52f2dac3ac63f))

## [1.1.1](https://github.com/mywill/YetAnotherGitGui/compare/v1.1.0...v1.1.1) (2026-02-13)


### Bug Fixes

* Update the CI and read me for the pnpm swap ([ad82182](https://github.com/mywill/YetAnotherGitGui/commit/ad821829f8cd66df735ba51ec7d653d073a3f251))

# [1.1.0](https://github.com/mywill/YetAnotherGitGui/compare/v1.0.4...v1.1.0) (2026-02-12)


### Features

* this is a chore but i need a release.. this is swapping to pnpm to fix some issues with platform specific dependnencies ([709c073](https://github.com/mywill/YetAnotherGitGui/commit/709c0732a860a6132f440b30abe7896965ec3e89))

## [1.0.4](https://github.com/mywill/YetAnotherGitGui/compare/v1.0.3...v1.0.4) (2026-02-12)


### Bug Fixes

* fix issue with complatation in strict mode ([611b86f](https://github.com/mywill/YetAnotherGitGui/commit/611b86fb6c829bfcad80b02dd7473da0b56003e5))

## [1.0.3](https://github.com/mywill/YetAnotherGitGui/compare/v1.0.2...v1.0.3) (2026-02-12)


### Bug Fixes

* more ci updates ([2d45a98](https://github.com/mywill/YetAnotherGitGui/commit/2d45a98ecb6534ab52287fbc995c0557078138e2))

## [1.0.2](https://github.com/mywill/YetAnotherGitGui/compare/v1.0.1...v1.0.2) (2026-02-11)


### Bug Fixes

* upate to use tauri action to fix issues with releases. ([5c1dd64](https://github.com/mywill/YetAnotherGitGui/commit/5c1dd647a11123def96c6b98150942eda6b1c4f8))

## [1.0.1](https://github.com/mywill/YetAnotherGitGui/compare/v1.0.0...v1.0.1) (2026-02-11)


### Bug Fixes

* more pipline updats ([3791ecc](https://github.com/mywill/YetAnotherGitGui/commit/3791ecc8032a586329a0ffbd33b25d7e33a7c69e))

# 1.0.0 (2026-02-11)


### Bug Fixes

* pipline fixes. ([9dd1e87](https://github.com/mywill/YetAnotherGitGui/commit/9dd1e87b89c64b15edcacc704624f61ea97bda8e))


### Features

* First commit of git gui project as MVP of features: commit graph, ([cc568f0](https://github.com/mywill/YetAnotherGitGui/commit/cc568f09d3c5507f676105214b02e94d15fbe3ea))
