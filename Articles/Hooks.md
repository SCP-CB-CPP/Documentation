# Hooks

Hooks allow your scripts to define functions that are called at various points throughout the game.

Some hooks allow returning a `bool` in order to completely override the behavior of the base game, as well as any mods that are loaded before your mod.

> [!warning]
> Hooks that allow returning a `bool` *MUST* return one, in order to prevent undefined behavior from occurring.

## void Hook_InitializeLauncher()

Called when the launcher is initialized.
Only called when the launcher is enabled.

Custom resources used in the launcher should be loaded here.

> [!caution]
> Images that are loaded here will be freed when proceeding from the launcher.

## void Hook_Initialize()

Called when the game is initialized.

This is where custom image, font, shader and audio resources, as well as custom options can be loaded.

> [!caution]
> All entities, brushes and textures are freed when quitting to the main menu. Therefore, these should *NOT* be loaded here.

Example:
```cs
Sound s;
Music m;
Achievement CustomAchv;
Image CustomMeter, CustomIcon;

void Hook_Initialize() {
    // Load custom resources
    s = Sound::Load("SFX\\Horror\\bx3d.ogg");
    m = Music::RegisterCustom("SFX\\Radio\\scpradio0.ogg");
    CustomAchv = Achievement::Create("CustomAchv", false);
    CustomAchv.InsertBefore(Achievement::AchvConsole);
    CustomMeter = LoadImageHUDScaled("GFX\\CustomMeter");
    CustomIcon = LoadImageHUDScaled("GFX\\CustomIcon");
}
```

## void Hook_Shutdown()

Called when your mod is unloaded.

Resources loaded in `Hook_Initialize` should be freed here.

## void Hook_SaveOptions()

Called when the game's options are being serialized to the `options.ini` file, allowing your mod to serialize its own options with it as well.

> [!tip]
> When saving your custom options, prefix them with an identifier that is (hopefully) unique to your mod, in order to prevent potential conflicts with other mods.

## void Hook_Update()

Called once per frame after the game has finished its processing and rendering, but before the rendered image is displayed to the screen.

Example:
```cs
bool tick;

void Hook_Update() {
    if (Menu::IsMainMenuOpen) {
        // New Game tab
        if (Menu::MainMenuTab == 1) {
            // Draw a frame next to the New Game frame
            float x = 745 * Menu::Scale;
            float y = 367 * Menu::Scale;
            float w = 520 * Menu::Scale;
            float h = 411 * Menu::Scale;
            Menu::DrawFrame(x, y, w, h);
            Text(x+15 * Menu::Scale, y+15 * Menu::Scale, "Lorem ipsum dolor sit amet");
            tick = Menu::DrawTick(x+15 * Menu::Scale, y+35 * Menu::Scale, tick)
        }
    }
}

```

## bool Hook_DrawHUD()

Called before the HUD is drawn.

Example:
```cs
Image CustomMeter;
Image CustomIcon;

// Images need to be loaded beforehand with Hook_Initialize
void Hook_Initialize() {
    CustomMeter = LoadImageHUDScaled("GFX\\CustomMeter");
    CustomIcon = LoadImageHUDScaled("GFX\\CustomIcon");
}

bool Hook_DrawHUD() {
    // Meter
    int width = 204 * HUD::Scale;
    int x = HUD::StartX + 80 * HUD::Scale;
    int y = HUD::EndY - 135 * HUD::Scale;
    Menu::DrawBar(CustomMeter, x, y, width, (100.0 - Player::Bloodloss) / 100.0);
    // Icon
    SetColor(255, 255, 255);
    Rect(x - 50 * HUD::Scale - 1, y - 1, 30 * HUD::Scale + 2, 32 * HUD::Scale + 2, 0);
    CustomIcon.Draw(x - 50 * HUD::Scale, y);

    return false;
}
```

## bool Hook_IsAnyMenuOpen()

Allows for implementing custom menus that automatically implement certain behaviors, like showing a mouse cursor and pausing the game.
Examples include SCP-294's interface and the inventory.

## bool Hook_IsPaused()

Allows for manually pausing the game.

## bool Hook_MovePlayer()

Called before the player character is moved according to the current game states and the player's inputs.

## bool Hook_MouseLook(bool handleInput)

Called before the player's mouse input is translated to the player camera's pitch and yaw.

## bool Hook_KillPlayer()

Called before the player character would be killed. The player is not killed when overridden.

## bool Hook_ExecuteConsoleCommand(@ref string cmd)

Called when a console command is being executed by the player. Used to implement custom console commands or modify the behavior of existing ones.

Example:
```cs
bool Hook_ExecuteConsoleCommand(string cmd) {
    if (cmd == "ping") {
        Console::CreateMessage("Pong!");
        return true;
    }
    return false;
}
```

## bool Hook_LoadEntities()

Called when the game transitions from the main menu to loading a save. Can be both an existing or new save. Can be used to load static resources like textures, entities and brushes that are needed in-game.

Example:
```cs
Skybox skybox;

void Hook_LoadEntities() {
    skybox = Skybox::Create("GFX\\map\\sky\\sky");
}
```

## void Hook_NullGame()

Called when the game quits to the main menu, after all vanilla resources have been freed.
Can be used to free certain mod-specific resources.

> [!NOTE]
> All entities, brushes and textures (so neither images nor sounds!) are cleared via @ref B3D::ClearWorld before this hook is called.
> This means they do not have to be freed, but resetting a dangling reference held in a mod to null may be desirable.

Example:
```cs
Skybox skybox;

void Hook_NullGame() {
    skybox = null;
}
```

## bool Hook_DrawLoading(int percentage, bool isShortLoading)

Called every time the loading screen percentage is updated and the loading screen is drawn.
Can be overridden to implement a completely custom loading screen.

A `percentage` of 0 indicates that a loading sequence is being started and a specific loading screen is selected (@ref CB::LoadingScreen::Selected).
This hook is called after the base game has selected a loading screen, allowing the hook to potentially override this selection.

When overridden, at a `percentage` of 100, the loading screen should be continuously drawn until the user proceeds via pressing a key or mouse button (the base game uses `B3D::GetKey() != 0 || B3D::MouseHit(1) > 0`).
When not overridden, at a `percentage` of 100, this hook is called within the base game's drawing loop, which allows drawing additional loading screen elements without extra effort.

`isShortLoading` is `true` for the loading sequences at initial game startup and the elevator transitions to the gates.
When `isShortLoading` is `true`, the base game does not play the audio associated with the CWM loading screen.

## bool Hook_UpdateMusic()

Called every frame.

## bool Hook_MapInitializeDimensions()

Called after @ref Map::Width and @ref Map::Height have been initialized from `Data/map.ini`.
Should only be overridden when the map dimensions are configured dynamically in-game.

## bool Hook_MapCreateLayout()

Called before the map's layout is initialized in @ref Map::Temporary.
Can be overridden to replace the vanilla generation.
Regular rooms are initialized to 1, while checkpoints are initialized to 255.

## bool Hook_MapForceRooms()

Called before the minimum number of rooms per type as specified in `Data/map.ini` is attempted to be forced onto the map grid.
When hooking into this, care must be taken to maintain the correct values within @ref Map::Temporary and @ref Map::RoomAmounts.

## bool Hook_MapSetRooms()

Called before the hardcoded rooms, as well as the rooms with a `set room` property from `Data/rooms.ini` are being added to @ref Map::Room.
@ref Map::MinPositions and @ref Map::MaxPositions delimit the array by room type and zone (in that order).

## bool Hook_MapCreateRooms(int loadingStart, float loadingCount)

Called before rooms are instantiated from @ref Map::Temporary, @ref Map::Room and `Data/rooms.ini`.
The arguments are intended to be used to convey the method progress via @ref DrawLoading.

## bool Hook_MapPreventRoomOverlaps()

Called before room overlaps are detected amd attempted to be resolved.

## bool Hook_MapCreateDoors()

Called before doors between rooms are instantiated.

## bool Hook_MapConnectAdjacentRooms()

Called before adjacent rooms are connected to each other and the doors that connect them via @ref Room::Adjacent and @ref Room::AdjacentDoor.

## bool Hook_InitializeEvents()

Called before the events for a newly created save are initialized. Allows initializing custom events via @ref CB::Event::Create.

Example:
```cs
bool Hook_InitializeEvents() {
    Event::Create("guardspin", "room3pit", 0, 1);
    Event::Create("914", "914", 0, 1);
    return true;
}
```

## bool Hook_UpdateEvent(@ref CB::Event)

Called for every event every frame. Used to add behavior to custom events or modify the behavior of existing events.

Example:
```cs
bool Hook_UpdateEvent(CB::Event e) {
    if (e.Name == "guardspin") {
        e.Room.Objects[1].Turn(0, FPSFactor * 10, 0);
    }
    return false;
}
```

## bool Hook_FillRoom(@ref CB::Room)

Called when a room is created, before it is filled with doors, items and other entities. Used to add entities to custom rooms or modify the entities found in existing rooms.

> [!CAUTION]
> The room entity may be rotated and moved after this hook has been called.
> All entities created in this hook SHOULD be parented to the @ref CB::Room::Object.

Example:
```cs
bool Hook_FillRoom(CB::Room r) {
    if (r.Template.Name == "myroom") {
        Item it = Item("key6", r.X, r.Y + 100.0 / 256.0, r.Z);
        it.Collider.Rotate(0.0, r.Angle + 45.0, 0.0);
        it.Collider.SetParent(r.Object);

        return false;
    }
    
    return false;
}
```

## void Hook_PostFillRoom(@ref CB::Room)

Called when a room is created, after it has been filled with doors, items and other entities. Used to manipulate the entities the room has been filled with.

> [!tip]
> When seeking to move already placed entities, keep in mind that they are already parented to the room's pivot entity, which is already scaled with the room scale.
> This means newly specified local positions must not be manually scaled with the room scale.
> DO: `r.Objects[0].Position(1144.0, -448.0, 704.0);`; DON'T: `r.Objects[0].Position(1144.0 / 256.0, -448.0 / 256.0, 704.0 / 256.0);`

## bool Hook_LoadRoomTemplateEntity(@ref CB::RoomTemplate, int rMeshVersion, @ref B3D::Stream, @ref string entityName)

Called before a map entity is loaded from an .rmesh file. Can be used to implement custom map entity types or override how existing entity types are loaded.

> [!TIP]
> When implementing a custom map entity type, include a version byte in order to support backwards compatibility.

## void Hook_PostLoad()

Called when loading is finished and control is about to be handed to the player. Called after the player has pressed any key to continue.

## bool Hook_CreateItem(@ref CB::Item)

Called when an item is created. Handles initialization of inventories for inventory items like wallet and clipboard unless overridden.

## bool Hook_UpdateItem(@ref CB::Item)

Called for every item every frame. Can be used for custom item logic. Handles gravity, reachability calculations for being picked up by the player and item-push behavior unless overridden.

## void Hook_RemoveItem(@ref CB::Item)

Called when an item is removed from the world and freed.

## bool Hook_PickItem(@ref CB::Item)

Called when the player tries to pick up an item with sufficient inventory space remaining. The item is not added to the player's inventory when this function is overridden.

## bool Hook_DropItem(@ref CB::Item)

Called after the player dropped an item from their inventory.

## void Hook_SelectItem(@ref CB::Item)

Called when the player uses an item from their inventory.

## void Hook_CombineItems(@ref CB::Item draggedItem, @ref CB::Item draggedOntoItem)

Called when the player tries to combine two items.

## void Hook_CreateNPC(@ref CB::NPC)

Called before an NPC is initialized according to its @ref CB::NPC::Type.

## void Hook_PostCreateNPC(@ref CB::NPC)

Called after an NPC is initialized.

## bool Hook_RemoveNPC(@ref CB::NPC)

Called before an NPC is about to be removed. Can be used to prevent an NPC from being removed. There is no danger of persisting NPCs when transitioning to the main menu, as they are deleted separately then.

## bool Hook_UpdateNPC(@ref CB::NPC)

Called for every NPC every frame. Used to add behavior to custom NPCs or modify the behavior of existing NPCs.

## bool Hook_ChangeNPCTexture(@ref CB::NPC, int prevTextureID)

Called in @ref CB::NPC::ChangeTexture. Used to apply custom skins to NPCs. @ref CB::NPC::TextureID contains the new texture ID. @ref CB::NPC::Object must be freed if it is not re-used.
@ref CB::NPC::CopyExistingObject can be used to copy an already loaded model for the new texture ID.

## CB::NPC::Type Hook_ConsoleNPCNameToType(@ref string name)

Called when an NPC's name is to be parsed from console input.
Returning `-1` will delegate responsibility to lower-priority mods and the base game.

## string Hook_ConsoleNPCTypeToName(CB::NPC::Type type, bool isPlural)

Called when an NPC's name is to be printed to the console.
Returning `""` will delegate responsibility to lower-priority mods and the base game.

## int Hook_ConsoleSpawnNPC(CB::NPC::Type type)

Called when an NPC is to be spawned from the console.
Returning `-1` will delegate responsibility to lower-priority mods and the base game.
Returning `0` will disallow the NPC from being spawned via the console.
Should only be overridden for custom NPCs when specific changes are necessary to make the NPC function correctly upon creation, in which case `1` must be returned.
By default, NPCs are created 0.2 units above the player collider's position.

## int Hook_ConsoleCheckCanChangeNPCSpeed(CB::NPC::Type type)

Called when an NPC's speed is about to be changed via the console.
Returning `-1` will delegate responsibility to lower-priority mods and the base game.
Should only be overridden for custom NPCs to indicate that it is unaffected by the @ref NPC::Speed value by returning `0`.
Returning `1` will indicate that the NPCs speed can be changed (the default for custom NPCs).
Can also be overridden to indicate that a script modification to a base game NPC will allow it to be affected by the @ref NPC::Speed value.

## int Hook_ConsoleCheckCanToggleNPC(CB::NPC::Type type)

Called when an NPC is about to be enabled/disabled.
Returning `-1` will delegate responsibility to lower-priority mods and the base game.
Must only be overridden when implementations for `Hook_EnableNPC` and `Hook_DisableNPC` are provided for an NPC type, which is supported in the base game, in which case `1` must be returned.
Returning `0` will indicate that the NPC cannot be enabled/disabled (the default for custom NPCs).

## bool Hook_EnableNPC(@ref CB::NPC)

Called when an NPC is to be enabled.

> [!NOTE]
> It is not guaranteed, that the NPC has previously been disabled.
> This hook may be called on already enabled NPCs.

> [!IMPORTANT]
> `Hook_ConsoleCheckCanToggleNPC` must be overridden to allow for this hook to be called.
> `Hook_DisableNPC` must also be overridden to actually do the disabling, which this hook undoes.

## bool Hook_DisableNPC(@ref CB::NPC)

Called when an NPC is to be disabled.

> [!NOTE]
> It is not guaranteed, that the NPC has previously been enabled.
> This hook may be called on already disabled NPCs.

> [!IMPORTANT]
> `Hook_ConsoleCheckCanToggleNPC` must be overridden to allow for this hook to be called.
> `Hook_EnableNPC` must also be overridden to undo the disabling.

## bool Hook_UpgradeNPC914(@ref CB::NPC, @ref CB::SCP914::Setting, float x, float y, float z)

Called when an NPC is being refined via SCP-914.
The coordinates x, y and z specify the world position at which the resulting object should be spawned.

## bool Hook_CreateDoor(@ref CB::Door, float x, float y, float z, bool useCollisionMesh)

Called before a door is created, after the object's data fields have been initialized.
Can be used to implement custom door types.

## void Hook_PostCreateDoor(@ref CB::Door)

Called after a door has been created.

## bool Hook_UpdateDoor(@ref CB::Door)

Called for every door every frame.
When overridden, responsible for updating @ref CB::Player::ClosestDoor, @ref CB::Player::ClosestButton, managing @ref CB::Door::OpenState, positions of @ref CB::Door::Object and @ref CB::Door::Object2, as well as the alpha of the @ref CB::Door::HitObject.
Can be used to implement custom door types.

## int Hook_CanUseDoor(@ref CB::Door, bool showMsg, bool playSFX)

Called before a door is opened.
Returning `-1` will delegate responsibility to lower-priority mods and the base game.
Returning `0` will indicate that the door cannot be used.
Returning `1` will indicate that the door can be used.

## bool Hook_UseDoor(@ref CB::Door, bool showMsg, bool playSFX)

Called when a door is being opened, either by a player, NPC or event.
Whether the door can be opened is determined beforehand via @ref Door::CanUse (which can be hooked into using `Hook_CanUseDoor`).
This hook will only be called if the door can be opened.

## bool Hook_Use914(@ref CB::Item, @ref CB::SCP914::Setting, float x, float y, float z)

Called when an item is being refined via SCP-914.
The coordinates x, y and z specify the world position at which the resulting object should be spawned.
