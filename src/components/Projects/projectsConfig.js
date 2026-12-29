// How the projects are shown.
// 'stage'  = one project at a time on the whole screen, driven by scrolling (ProjectStage.jsx)
// 'folder' = the pile of folder cards (ProjectStack.jsx), as before
export const PROJECT_VIEW = 'stage'

// The heading of the section.
// 'title'    = the heading says what is shown ("Selected projects", "All projects", ...) and is
//              itself the filter: the arrow behind it opens the choice
// 'dropdown' = "Projects" with the filter beside it, as before
export const PROJECT_HEADING = 'title'

// Stage only: when you stop scrolling halfway between two projects, go on to the next one.
export const STAGE_SNAP = true

// How the pictures sit on the folder cards of the Projects section.
//   FOLDER_COVER  'whole'    a picture with a transparent background shows its whole object,
//                            as large as the lower part of the card allows, without the fade
//                 'cropped'  as set by `card` in project.md, with the fade over the bottom
//                            (pictures with a background of their own are always shown so)
export const FOLDER_COVER = 'whole'

// Whether a project with a 3D model (`model:` in project.md) shows it in motion on its card
// (ModelStage.jsx) instead of the picture.
export const FOLDER_MODEL = true

// What the stage shows of a project: 'video' = its looping video (`video:` in project.md),
// else its cover picture; 'model' = its 3D model in motion (the view before).
export const STAGE_MEDIA = 'video'
