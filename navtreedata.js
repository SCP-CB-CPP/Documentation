/*
 @licstart  The following is the entire license notice for the JavaScript code in this file.

 The MIT License (MIT)

 Copyright (C) 1997-2020 by Dimitri van Heesch

 Permission is hereby granted, free of charge, to any person obtaining a copy of this software
 and associated documentation files (the "Software"), to deal in the Software without restriction,
 including without limitation the rights to use, copy, modify, merge, publish, distribute,
 sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is
 furnished to do so, subject to the following conditions:

 The above copyright notice and this permission notice shall be included in all copies or
 substantial portions of the Software.

 THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING
 BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
 DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

 @licend  The above is the entire license notice for the JavaScript code in this file
*/
var NAVTREE =
[
  [ "SCP - Containment Breach", "index.html", [
    [ "Hooks", "md_Articles_2Hooks.html", [
      [ "void Hook_InitializeLauncher()", "md_Articles_2Hooks.html#autotoc_md1", null ],
      [ "void Hook_Initialize()", "md_Articles_2Hooks.html#autotoc_md2", null ],
      [ "void Hook_Shutdown()", "md_Articles_2Hooks.html#autotoc_md3", null ],
      [ "void Hook_SaveOptions()", "md_Articles_2Hooks.html#autotoc_md4", null ],
      [ "void Hook_Update()", "md_Articles_2Hooks.html#autotoc_md5", null ],
      [ "bool Hook_DrawHUD()", "md_Articles_2Hooks.html#autotoc_md6", null ],
      [ "bool Hook_IsAnyMenuOpen()", "md_Articles_2Hooks.html#autotoc_md7", null ],
      [ "bool Hook_IsPaused()", "md_Articles_2Hooks.html#autotoc_md8", null ],
      [ "bool Hook_MovePlayer()", "md_Articles_2Hooks.html#autotoc_md9", null ],
      [ "bool Hook_MouseLook(bool handleInput)", "md_Articles_2Hooks.html#autotoc_md10", null ],
      [ "bool Hook_KillPlayer()", "md_Articles_2Hooks.html#autotoc_md11", null ],
      [ "bool Hook_ExecuteConsoleCommand(<a class=\"el\" href=\"classstring.html\" title=\"string\">string</a> cmd)", "md_Articles_2Hooks.html#autotoc_md12", null ],
      [ "void Hook_LoadEntities()", "md_Articles_2Hooks.html#autotoc_md13", null ],
      [ "void Hook_NullGame()", "md_Articles_2Hooks.html#autotoc_md14", null ],
      [ "bool Hook_DrawLoading(int percentage, bool isShortLoading)", "md_Articles_2Hooks.html#autotoc_md15", null ],
      [ "bool Hook_UpdateMusic()", "md_Articles_2Hooks.html#autotoc_md16", null ],
      [ "bool Hook_MapInitializeDimensions()", "md_Articles_2Hooks.html#autotoc_md17", null ],
      [ "bool Hook_MapCreateLayout()", "md_Articles_2Hooks.html#autotoc_md18", null ],
      [ "bool Hook_MapForceRooms()", "md_Articles_2Hooks.html#autotoc_md19", null ],
      [ "bool Hook_MapSetRooms()", "md_Articles_2Hooks.html#autotoc_md20", null ],
      [ "bool Hook_MapCreateRooms(int loadingStart, float loadingCount)", "md_Articles_2Hooks.html#autotoc_md21", null ],
      [ "bool Hook_MapPreventRoomOverlaps()", "md_Articles_2Hooks.html#autotoc_md22", null ],
      [ "bool Hook_MapCreateDoors()", "md_Articles_2Hooks.html#autotoc_md23", null ],
      [ "bool Hook_MapConnectAdjacentRooms(<a class=\"el\" href=\"classCB_1_1Room.html\" title=\"CB::Room\">CB::Room</a>)", "md_Articles_2Hooks.html#autotoc_md24", null ],
      [ "bool Hook_InitializeEvents()", "md_Articles_2Hooks.html#autotoc_md25", null ],
      [ "bool Hook_UpdateEvent(<a class=\"el\" href=\"classCB_1_1Event.html\" title=\"CB::Event\">CB::Event</a>)", "md_Articles_2Hooks.html#autotoc_md26", null ],
      [ "bool Hook_FillRoom(<a class=\"el\" href=\"classCB_1_1Room.html\" title=\"CB::Room\">CB::Room</a>)", "md_Articles_2Hooks.html#autotoc_md27", null ],
      [ "void Hook_PostFillRoom(<a class=\"el\" href=\"classCB_1_1Room.html\" title=\"CB::Room\">CB::Room</a>)", "md_Articles_2Hooks.html#autotoc_md28", null ],
      [ "bool Hook_LoadRoomTemplateEntity(<a class=\"el\" href=\"classCB_1_1RoomTemplate.html\" title=\"CB::RoomTemplate\">CB::RoomTemplate</a>, int rMeshVersion, <a class=\"el\" href=\"classB3D_1_1Stream.html\" title=\"B3D::Stream\">B3D::Stream</a>, <a class=\"el\" href=\"classstring.html\" title=\"string\">string</a> entityName)", "md_Articles_2Hooks.html#autotoc_md29", null ],
      [ "void Hook_PostLoad()", "md_Articles_2Hooks.html#autotoc_md30", null ],
      [ "bool Hook_CreateItem(<a class=\"el\" href=\"classCB_1_1Item.html\" title=\"CB::Item\">CB::Item</a>)", "md_Articles_2Hooks.html#autotoc_md31", null ],
      [ "bool Hook_UpdateItem(<a class=\"el\" href=\"classCB_1_1Item.html\" title=\"CB::Item\">CB::Item</a>)", "md_Articles_2Hooks.html#autotoc_md32", null ],
      [ "void Hook_RemoveItem(<a class=\"el\" href=\"classCB_1_1Item.html\" title=\"CB::Item\">CB::Item</a>)", "md_Articles_2Hooks.html#autotoc_md33", null ],
      [ "bool Hook_PickItem(<a class=\"el\" href=\"classCB_1_1Item.html\" title=\"CB::Item\">CB::Item</a>)", "md_Articles_2Hooks.html#autotoc_md34", null ],
      [ "bool Hook_DropItem(<a class=\"el\" href=\"classCB_1_1Item.html\" title=\"CB::Item\">CB::Item</a>)", "md_Articles_2Hooks.html#autotoc_md35", null ],
      [ "void Hook_SelectItem(<a class=\"el\" href=\"classCB_1_1Item.html\" title=\"CB::Item\">CB::Item</a>)", "md_Articles_2Hooks.html#autotoc_md36", null ],
      [ "void Hook_CombineItems(<a class=\"el\" href=\"classCB_1_1Item.html\" title=\"CB::Item\">CB::Item</a> draggedItem, <a class=\"el\" href=\"classCB_1_1Item.html\" title=\"CB::Item\">CB::Item</a> draggedOntoItem)", "md_Articles_2Hooks.html#autotoc_md37", null ],
      [ "void Hook_CreateNPC(<a class=\"el\" href=\"classCB_1_1NPC.html\" title=\"CB::NPC\">CB::NPC</a>)", "md_Articles_2Hooks.html#autotoc_md38", null ],
      [ "void Hook_PostCreateNPC(<a class=\"el\" href=\"classCB_1_1NPC.html\" title=\"CB::NPC\">CB::NPC</a>)", "md_Articles_2Hooks.html#autotoc_md39", null ],
      [ "bool Hook_RemoveNPC(<a class=\"el\" href=\"classCB_1_1NPC.html\" title=\"CB::NPC\">CB::NPC</a>)", "md_Articles_2Hooks.html#autotoc_md40", null ],
      [ "bool Hook_UpdateNPC(<a class=\"el\" href=\"classCB_1_1NPC.html\" title=\"CB::NPC\">CB::NPC</a>)", "md_Articles_2Hooks.html#autotoc_md41", null ],
      [ "bool Hook_ChangeNPCTexture(<a class=\"el\" href=\"classCB_1_1NPC.html\" title=\"CB::NPC\">CB::NPC</a>, int prevTextureID)", "md_Articles_2Hooks.html#autotoc_md42", null ],
      [ "CB::NPC::Type Hook_ConsoleNPCNameToType(<a class=\"el\" href=\"classstring.html\" title=\"string\">string</a> name)", "md_Articles_2Hooks.html#autotoc_md43", null ],
      [ "string Hook_ConsoleNPCTypeToName(CB::NPC::Type type, bool isPlural)", "md_Articles_2Hooks.html#autotoc_md44", null ],
      [ "int Hook_ConsoleSpawnNPC(CB::NPC::Type type)", "md_Articles_2Hooks.html#autotoc_md45", null ],
      [ "int Hook_ConsoleCheckCanChangeNPCSpeed(CB::NPC::Type type)", "md_Articles_2Hooks.html#autotoc_md46", null ],
      [ "int Hook_ConsoleCheckCanToggleNPC(CB::NPC::Type type)", "md_Articles_2Hooks.html#autotoc_md47", null ],
      [ "bool Hook_EnableNPC(<a class=\"el\" href=\"classCB_1_1NPC.html\" title=\"CB::NPC\">CB::NPC</a>)", "md_Articles_2Hooks.html#autotoc_md48", null ],
      [ "bool Hook_DisableNPC(<a class=\"el\" href=\"classCB_1_1NPC.html\" title=\"CB::NPC\">CB::NPC</a>)", "md_Articles_2Hooks.html#autotoc_md49", null ],
      [ "bool Hook_UpgradeNPC914(<a class=\"el\" href=\"classCB_1_1NPC.html\" title=\"CB::NPC\">CB::NPC</a>, CB::SCP914::Setting, float x, float y, float z)", "md_Articles_2Hooks.html#autotoc_md50", null ],
      [ "bool Hook_CreateDoor(<a class=\"el\" href=\"classCB_1_1Door.html\" title=\"CB::Door\">CB::Door</a>, float x, float y, float z, bool useCollisionMesh)", "md_Articles_2Hooks.html#autotoc_md51", null ],
      [ "void Hook_PostCreateDoor(<a class=\"el\" href=\"classCB_1_1Door.html\" title=\"CB::Door\">CB::Door</a>)", "md_Articles_2Hooks.html#autotoc_md52", null ],
      [ "bool Hook_UpdateDoor(<a class=\"el\" href=\"classCB_1_1Door.html\" title=\"CB::Door\">CB::Door</a>)", "md_Articles_2Hooks.html#autotoc_md53", null ],
      [ "int Hook_CanUseDoor(<a class=\"el\" href=\"classCB_1_1Door.html\" title=\"CB::Door\">CB::Door</a>, bool showMsg, bool playSFX)", "md_Articles_2Hooks.html#autotoc_md54", null ],
      [ "bool Hook_UseDoor(<a class=\"el\" href=\"classCB_1_1Door.html\" title=\"CB::Door\">CB::Door</a>, bool showMsg, bool playSFX)", "md_Articles_2Hooks.html#autotoc_md55", null ],
      [ "bool Hook_Use914(<a class=\"el\" href=\"classCB_1_1Item.html\" title=\"CB::Item\">CB::Item</a>, CB::SCP914::Setting, float x, float y, float z)", "md_Articles_2Hooks.html#autotoc_md56", null ]
    ] ],
    [ "Namespaces", "namespaces.html", [
      [ "Namespace List", "namespaces.html", "namespaces_dup" ],
      [ "Namespace Members", "namespacemembers.html", [
        [ "All", "namespacemembers.html", null ],
        [ "Functions", "namespacemembers_func.html", null ],
        [ "Variables", "namespacemembers_vars.html", null ]
      ] ]
    ] ],
    [ "Classes", "annotated.html", [
      [ "Class List", "annotated.html", "annotated_dup" ],
      [ "Class Index", "classes.html", null ],
      [ "Class Members", "functions.html", [
        [ "All", "functions.html", null ],
        [ "Functions", "functions_func.html", null ],
        [ "Variables", "functions_vars.html", null ]
      ] ]
    ] ],
    [ "Files", "files.html", [
      [ "File List", "files.html", "files_dup" ]
    ] ]
  ] ]
];

var NAVTREEINDEX =
[
"annotated.html",
"namespaceCB_1_1Inventory.html"
];

var SYNCONMSG = 'click to disable panel synchronization';
var SYNCOFFMSG = 'click to enable panel synchronization';
var LISTOFALLMEMBERS = 'List of all members';