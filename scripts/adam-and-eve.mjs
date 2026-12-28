// A single source for the continuous text, also used by the read-aloud player.
export const adamStory = `<div class="adam-lesson">
  <div role="tablist" aria-label="Adam and Eve">
    <button type="button" role="tab" id="adam-reading" aria-selected="true" aria-controls="adam-text">Reading</button>
    <button type="button" role="tab" id="adam-listen" aria-selected="false" tabindex="-1" aria-controls="adam-player">Listen</button>
    <button type="button" role="tab" id="adam-test" aria-selected="false" tabindex="-1" aria-controls="adam-questions">Test Yourself</button>
  </div>
  <div role="tabpanel" id="adam-text" aria-labelledby="adam-reading" tabindex="0">
    <article class="adam-prose" aria-label="The story of Adam and Eve">
      <p>Before Adam and Eve ever walked on the earth, Allah told the angels that people would live here, one generation after another. The angels wondered why Allah would place on earth those who might cause harm and shed blood, while they praised Him. Allah told them that He knew what they did not know.</p>
      <p>Allah created Adam from clay and gave him life. He taught Adam the names of things. Then He showed those things to the angels and asked them to name them. The angels acknowledged that they knew only what Allah had taught them. When Allah asked Adam, he could tell them the names.</p>
      <p>Allah commanded the angels to bow down before Adam. They all obeyed. But Iblis, who was there among them, refused. He was one of the jinn. He thought the fire from which he had been created made him better than Adam, who had been made from clay. His pride kept him from obeying Allah. When he was cast out, he vowed to lead people away from the right path.</p>
      <p>There was also a greeting that Adam would pass on to his children. The Prophet Muhammad, peace be upon him, told us that Allah sent Adam to greet a group of angels and listen carefully to their reply. Adam wished them peace. They wished him peace in return and added a prayer for Allah’s mercy. That is the greeting we still share today when we say, “Assalamu alaikum.”</p>
      <p>Allah gave Adam a companion, his wife Eve, known in Arabic as Hawwa. Together they lived in the Garden. They had food whenever they wished, water to drink and shelter from the heat. They could eat freely from so many trees. Only one tree was out of bounds. Allah told them to stay away from it and warned them that Satan was an enemy to them both.</p>
      <p>Satan came to them with a whisper. What if that tree could give them a life that would never end? He even swore that he was giving them sincere advice. Little by little, he deceived them. Adam and Eve both tasted from the tree.</p>
      <p>At once they became aware of their nakedness. They began gathering leaves from the Garden to cover themselves. Allah called to them. Had He not told them to keep away from that tree? Had He not warned them about their enemy?</p>
      <p>Adam and Eve had a choice about what to do next. Iblis had tried to justify his disobedience by claiming he was better than Adam. The two of them turned to Allah together. They admitted that they had wronged themselves and that, without His forgiveness and mercy, they would be lost.</p>
      <p>Allah taught Adam words of repentance and accepted his return to Him. When the time came for life on earth, Allah promised that guidance would come. Those who followed it would have no reason to fear or grieve.</p>
      <p>On earth, the family of Adam and Eve grew. One day, two of Adam’s sons each made an offering to Allah. One offering was accepted and the other was not. The brother whose offering was refused became so angry that he threatened to kill the other.</p>
      <p>His brother reminded him that Allah accepts the offerings of those who are mindful of Him. Even if he was attacked, he said, he would not reach out to kill his brother. He feared Allah, the Lord of all worlds.</p>
      <p>Tragically, the angry brother killed him. Then Allah sent a crow that scratched at the ground. Watching the bird, the brother realised how he could bury his brother’s body. He was filled with regret.</p>
      <p>Later accounts tell us a little about the end of Adam’s life. Ibn Kathir records a tradition that Adam gave his son Sheth advice before he died. Another account tells how Adam’s children went out looking for fruit from the Garden for their father. Angels met them and sent them home. The time had come for Adam’s life on earth to end.</p>
      <p>The generations Allah had spoken of continued long after Adam and Eve. We are part of that family too. Each time we greet one another with peace, we carry on the greeting Adam learnt. And whenever we make a mistake, we can remember what Adam and Eve did together. They admitted their wrong, asked Allah for mercy and found the way back to Him.</p>
    </article>
    <details class="adam-sources">
      <summary>Sources and notes</summary>
      <p>The story retells the meaning of the passages in English. The Qur’an refers to Adam’s wife without naming her. Hawwa is her traditional Arabic name. The Qur’an does not identify the kind of tree.</p>
      <p><a href="https://quran.com/2/30-39">Al-Baqarah 2:30–39</a> · <a href="https://quran.com/15/26-31">Al-Hijr 15:26–31</a> · <a href="https://quran.com/18/50">Al-Kahf 18:50</a> · <a href="https://quran.com/7/11-25">Al-Aʿraf 7:11–25</a> · <a href="https://quran.com/20/115-123">Ta-Ha 20:115–123</a> · <a href="https://quran.com/4/1">An-Nisa 4:1</a> · <a href="https://quran.com/5/27-31">Al-Ma’idah 5:27–31</a></p>
      <p>The greeting comes from <a href="https://sunnah.com/bukhari:6227">Sahih al-Bukhari 6227</a>. The accounts about Sheth and Adam’s final days are later reports collected in Ibn Kathir’s <cite>Early Days</cite>, in the discussion of Adam’s death and his advice to his son.</p>
    </details>
    <button type="button" class="adam-primary" data-start-test>Test Yourself →</button>
  </div>
  <div role="tabpanel" id="adam-player" aria-labelledby="adam-listen" hidden>
    <div class="adam-audio">
      <h3>Listen to Adam and Eve</h3>
      <p role="status" id="adam-status">Choose Play to hear the full story in your device’s voice.</p>
      <label>Story position<input type="range" min="0" value="0" step="1" id="adam-position"></label>
      <div class="adam-actions">
        <button type="button" id="adam-play" class="adam-primary">Play</button>
        <button type="button" id="adam-restart">Restart</button>
      </div>
      <div class="adam-options">
        <label>Voice<select id="adam-voice"><option value="">Device default</option></select></label>
        <label>Speed<select id="adam-rate"><option value="0.75">0.75×</option><option value="0.9">0.9×</option><option value="1" selected>1×</option><option value="1.15">1.15×</option><option value="1.3">1.3×</option></select></label>
      </div>
      <small>Backup voice by <a href="assets/flite-licence.txt">CMU Flite</a>. The voice loads from jsDelivr and runs on this device.</small>
    </div>
    <p id="adam-spoken"></p>
    <button type="button" class="adam-primary" data-start-test>Test Yourself →</button>
  </div>
  <div role="tabpanel" id="adam-questions" aria-labelledby="adam-test" hidden></div>
</div>`;
