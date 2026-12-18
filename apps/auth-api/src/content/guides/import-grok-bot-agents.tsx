import { ArticleImage } from "../../components/content/ArticleMedia";
import addMigrator from "./media/import-grok-bot-agents/add-migrator.png";
import exportInstructions from "./media/import-grok-bot-agents/export-instructions.png";
import importSource from "./media/import-grok-bot-agents/import-source.png";

export function ImportGrokBotAgents() {
  return (
    <>
      <p>
        You can copy your Grok Bot agents into OpenBot with a ZIP file. An export agent prepares the file in Grok Bot.
        Grok Bot packs the agents you choose into a ZIP file. OpenBot reads that file, shows a preview and creates the
        selected agents.
        Then OpenBot shows you what it found so you can choose which agents and channels to import.
      </p>

      <p>
        The export can include instructions, avatars, skills, scheduled routines, memories and selected workspace files.
        Group chats can become channels with their members and shared instructions. The export can save selected facts
        facts from them as memories instead.
      </p>

      <h2>Before you start</h2>

      <p>
        Update OpenBot and decide where the agents should live: on this computer or on an OpenBot server you have
        joined. The import goes into the server whose settings you open.
      </p>

      <p>
        You will also need access to your agents in Grok Bot and somewhere to save the export file. You can keep using
        the originals while you check the copies in OpenBot.
        from conversations as memories. The original messages stay in Grok Bot.
      </p>

      <h2>1. Open Import on the destination server</h2>

      <p>
        In the OpenBot desktop app, select the computer or server where you want the copied agents to live. Open{" "}
        <strong>Server settings → Import → Grok Bot</strong>. You can also select the finished ZIP in the browser or
        mobile app if the connected server supports import.
      </p>
      <ArticleImage
        src={importSource}
        alt="OpenBot Import settings showing Grok Bot as an import source."
        width={1184}
        height={737}
        caption="Choose Grok Bot as the import source in OpenBot."
      />

      <p>
        The page shows the export instructions and a card for <strong>OpenBot export</strong>. Select{" "}
        <strong>Open the export agent</strong>. This opens the Grok Bot page for <strong>Migrator by OpenBot</strong>,
        the agent prepared for this job.
      </p>
      <h2>2. Add the export agent in Grok Bot</h2>

      <p>
        Add it to Grok Bot. It is a separate export agent; you do not need to replace the instructions of an agent you
        already use.
        Leave <strong>Install the agent</strong> selected and choose <strong>Open the export agent</strong>. On the{" "}
        <strong>Migrator by OpenBot</strong> page, choose <strong>Add to Grok Bot</strong>. In the app, select{" "}
        <strong>Add Bot</strong> if Grok Bot shows that button.
      </p>
      <ArticleImage
        src={addMigrator}
        alt="Migrator by OpenBot in Grok Bot, with the Add Bot button."
        width={880}
        height={962}
        caption="Add Migrator by OpenBot to Grok Bot."
      />

      <h3>Set up the export agent yourself</h3>

      <p>
        If you prefer to set it up yourself, choose <strong>Set it up yourself</strong> in OpenBot. Copy or save the
        supplied <code>SKILL.md</code> and add it as a skill to a new Grok Bot agent used for this export. The export
        leaves out the export agent and its skill.
      </p>

      <h2>3. Request and save the ZIP</h2>

      <p>Send this message to the export agent in Grok Bot.</p>

      <blockquote>
        <p>Export my agents for OpenBot</p>
      </blockquote>
      <ArticleImage
        src={exportInstructions}
        alt="OpenBot instructions for adding the Grok Bot export agent, requesting an export and choosing the ZIP file."
        width={1184}
        height={1127}
        caption="Use the export message shown in OpenBot, then return with the completed ZIP file."
      />

      <p>
        Choose the agents and group chats you want and decide whether to include workspace files. The export skill
        workspace files. Choose a small set for your first import if you would like to check the result before moving
        the rest.
      </p>

      <p>
        Including files brings the selected working documents along. Leaving them out makes a smaller export. The export
        instructs the agent to exclude passwords, API keys and other secrets. Use the export summary to check what the
        material you include.
      </p>

      <p>The export agent leaves itself out of the archive. It also leaves out its own export skill.</p>

      <h2>3. Save the ZIP file</h2>

      <p>
        When the export finishes, the agent should give you one file in <strong>Downloads</strong>, named like{" "}
        <code>openbot-export-2026-10-27.zip</code>. The date in the name depends on when you export it.
        agent included and what it could not read.
      </p>

      <p>
        In <strong>Downloads</strong>, look for the completed ZIP whose name starts with <code>openbot-export-</code>.
        Keep it zipped so you can select the file in OpenBot. If you see a temporary <code>.zip.part</code> file, wait
      </p>

      <p>
        Read the export agent's summary of what it included and anything it could not read. If an important agent or
        file is missing, ask it to correct the export before continuing.
        for the export to finish.
      </p>

      <h2>4. Review the agents and channels before importing</h2>

      <p>
        Return to <strong>Server settings → Import → Grok Bot</strong> and select <strong>Choose export file</strong>.
      </p>

      <p>
        OpenBot shows counts for skills, routines, memories and files. Select the agents you want. To import a channel,
        select the channel and at least one of its members.
        selected to be imported.
      </p>

      <p>
        Select the agents and channels you want. Read any warnings about items that will not move, then use the Import
        button showing your selected counts.
      </p>

      <p>
        If a matching agent name already exists, OpenBot asks you to confirm the duplicate. A ZIP import creates a
        separate agent; it does not update the existing one.
        Check <strong>Some items will not move</strong> if it appears, then select the import button with your selected
        counts. If an agent already has the same name, <strong>Import duplicates</strong> adds a separate copy with its
        own chats, files and memories.
      </p>

      <h2>5. Check the imported setup</h2>

      <p>
        The <strong>Import finished</strong> screen lists what was imported and anything that was skipped. Open an
        In <strong>Import finished</strong>, open an imported agent and review its instructions, memories and skills.
      </p>

      <p>
        Included workspace files are in the <code>imported/</code> folder inside its workspace. If the export agent
        OpenBot workspace. If the original instructions were long, the export may keep a short version in the
        shortened long instructions, check <code>imported/INSTRUCTIONS.md</code> for the full text.
      </p>

      <p>
        Choose a provider and model in OpenBot and connect the provider if it needs sign-in. Your Grok Bot sign-in and
        agent's setup does not transfer a Grok Bot subscription or sign-in session.
      </p>

      <p>
        Review enabled routines and their times before relying on them. Then give the agent one small task, such as:
      </p>

      <blockquote>
        <p>
          Read your imported instructions and memories, list the files you can find in imported/, and tell me what needs
          setting up before you continue my work. Do not send or publish anything.
        subscription stay with the original service.
      </p>
      </blockquote>

      <h2>What moves, and what stays behind?</h2>

      <p>
        The export is designed to carry the agent's name, role, instructions, avatar, skills, supported routines and
        memories. Selected working files are optional. Group-chat setup, membership and saved facts can become channels
        and channel memories.
        Review which routines are enabled and confirm their times and time zones. Tasks that start from an event, such
        as an incoming email or webhook, need to be set up again in OpenBot. Check the export summary and{" "}
        <code>imported/EVENT-TASKS.md</code> if the export included that file.
      </p>

      <p>
        The original conversations do not become OpenBot chat history. Memories are a summary of selected facts, so
        check that the preferences, decisions and unfinished work you care about are represented correctly. Provider
        Give the copied agent one small task. For example, ask it to open one imported file and tell you which skills,
        sign-ins or services it needs to continue its work.
      </p>

      <p>
        For an import into this computer, OpenBot reads the ZIP locally. For a joined server, the ZIP is sent through
        the encrypted host connection to the computer running that server. If a remote export is too large, try fewer
        agents or leave workspace files out.
      </p>

      <h2>If the import does not work</h2>

      <p>
        If you cannot find the Grok Bot source, check that OpenBot is up to date and that you opened the settings of the
        intended server.
      </p>

      <p>
        If you cannot find <strong>Import</strong>, check that the destination server is online and up to date. If
        OpenBot rejects the ZIP, ask the export agent to rebuild it with the OpenBot export skill.
        import format; a general backup of the Grok Bot workspace is not the same file.
      </p>

      <p>
        If a server import fails because the export is too large, try fewer agents or leave workspace files out. If some
        agents already imported, check <strong>Not imported</strong> and the warnings, then select the missing agents
        Select the missing agents on a retry so you do not create extra copies of agents that already arrived.
      </p>

      <h2>Frequently asked questions</h2>

      <p>
        <strong>Will I keep all my chat history?</strong> No. The export agent turns important facts into memories.
        Original messages and their full conversation history are not imported.
      </p>

      <p>
        <strong>Can I move only one agent?</strong> Yes. Choose it when preparing the export or select only that agent
        in OpenBot's preview.
      </p>

      <p>
        <strong>What if I cannot install the ready export agent?</strong> OpenBot also offers{" "}
        <strong>Set it up yourself</strong>. Copy or save the supplied <code>SKILL.md</code>, add it to a separate
        export agent in Grok Bot, then send the same export message.
        when you retry.
      </p>
    </>
  );
}
