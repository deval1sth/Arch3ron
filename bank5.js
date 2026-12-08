/* Archeron · question bank 5: English Literature, RE and History recall (drafted by Antigravity, checked by Claude).
   Same line shape as bank2.js and bank4.js: "Question|Answer|wrong;wrong;wrong".
   Double-quoted text throughout so apostrophes can't break the file. */
'use strict';
Object.assign(BANKS, {
  /* ================= ENGLISH LITERATURE ================= */
  "el-poem-1": ["englit", "The Destruction of Sennacherib: close reading", `
What is the main idea of "The Destruction of Sennacherib"?|Human military power is nothing against the power of God|The glory of a long war;The beauty of the desert;The love of a soldier for his horse
Which animal does Byron compare the Assyrian army to in the first line?|A wolf attacking a fold of sheep|A lion;An eagle;A snake
What kills the Assyrian army?|The Angel of Death, who breathes on them in the night|A storm at sea;Another army;A plague of locusts
How does Byron show the change in the army between night and morning?|Leaves of the forest, green in summer and "withered and strown" after autumn|A fire that burns out;A river running dry;A sunset
How is the army's power described at the end?|It "melted like snow in the glance of the Lord"|It grew stronger;It marched home;It was buried in sand
Where does the story of the poem come from?|The Bible (the Second Book of Kings)|A Greek myth;A newspaper report;Shakespeare
`],
  "el-poem-2": ["englit", "The Charge of the Light Brigade: close reading", `
Which battle does the poem describe?|The Battle of Balaclava in the Crimean War|Waterloo;Trafalgar;The Somme
Which line opens the poem with repetition?|"Half a league, half a league"|"Into the valley of Death";"Honour the Light Brigade";"Cannon to right of them"
What does "Theirs not to make reply" show?|The soldiers had to obey without question|They praised the enemy;They refused orders;They were unsure what to do
What had gone wrong before the charge?|"Someone had blunder'd"|The horses were lame;The enemy surrendered;The weather turned
How does the poem end?|"Honour the Light Brigade, Noble six hundred!"|With the soldiers mocked;With a list of the dead;With the enemy praised
`],
  "el-quote-1": ["englit", "Macbeth: Out, damned spot", `
Who says "Out, damned spot!"?|Lady Macbeth|Macbeth;Banquo;Lady Macduff
In which act does the line come?|Act 5|Act 1;Act 3;Act 4
What is she doing when she says it?|Sleepwalking and trying to wash imagined blood off her hands|Planning Duncan's murder;Welcoming Duncan;Reading Macbeth's letter
What does the line reveal about her?|Guilt she can no longer control|Growing ambition;Joy at being queen;Fear of the witches
`],
  /* ================= RELIGIOUS EDUCATION ================= */
  "re-eth-1": ["re", "Ethics: euthanasia", `
What is a common religious objection to euthanasia?|Life is a gift from God, so only God should end it|It costs too much;It is not scientific;It is too quick
What is the name for the belief that life is holy and belongs to God?|Sanctity of life|Quality of life;Autonomy;Stewardship
Which argument is used FOR euthanasia?|People should have the right to choose when to die|Life is sacred;Doctors might make mistakes;Palliative care is available
What is the care that eases pain for the dying, offered as an alternative to euthanasia?|Palliative care (e.g. in a hospice)|Intensive surgery;Organ donation;Vaccination
`],
  "re-eth-2": ["re", "Ethics: the death penalty", `
What is a key argument against the death penalty?|An innocent person could be executed|It is too cheap;It is too rare;It is too slow to use
Which aim of punishment does the death penalty claim to serve by putting others off?|Deterrence|Reformation;Protection;Reparation
In which year was the death penalty abolished for murder in Great Britain?|1965|1945;1985;2001
Which aim of punishment can the death penalty never achieve?|Reformation|Retribution;Deterrence;Protection
`],
  "re-eth-3": ["re", "Ethics: war and peace", `
What is the Christian theory that sets conditions for a war to be fair?|Just War theory|Pacifism;Holy war;Stewardship
Which Just War condition says war must only be used when everything else has failed?|Last resort|Right authority;Proportion;Just cause
What does "jihad" primarily mean in Islam?|Striving or struggle to follow God|Holy war only;Economic power;Political rule
What is the belief that all war and violence is wrong?|Pacifism|Just War theory;Retribution;Terrorism
Which Christian group is known for its pacifist teaching?|The Quakers (Religious Society of Friends)|The Catholic Church;The Church of England;The Orthodox Church
`],
  "re-eth-4": ["re", "Ethics: the environment", `
What is the duty to look after God's creation called?|Stewardship|Dominion;Exploitation;Evolution
In Islam, what is the word for humans as trustees of the Earth?|Khalifah|Tawhid;Ummah;Akhirah
What is a religious argument for protecting the environment?|God created the Earth and entrusted it to humans|Nature is only for profit;The Earth will last forever;Humans have no duty to it
Which modern issue is often linked to religious teaching on stewardship?|Climate change|Space travel;Online privacy;Town planning
`],
  /* ================= HISTORY ================= */
  "hi-med-1": ["history", "Medicine: key discoveries", `
Who discovered penicillin in 1928?|Alexander Fleming|Louis Pasteur;Robert Koch;Joseph Lister
What was bloodletting with leeches meant to do?|Balance the four humours|Prevent infection;Stop pain;Kill germs
What breakthrough did Edward Jenner make in 1796?|The first vaccine, against smallpox|Penicillin;Antiseptic surgery;Germ theory
Who used carbolic acid to make surgery antiseptic?|Joseph Lister|William Harvey;Edward Jenner;Florence Nightingale
Who developed germ theory in 1861?|Louis Pasteur|Alexander Fleming;John Snow;James Simpson
`],
  "hi-med-2": ["history", "Medicine: public health", `
Who linked cholera to the Broad Street water pump in 1854?|John Snow|Robert Koch;Louis Pasteur;Edwin Chadwick
Which disease caused major epidemics in 19th-century British cities?|Cholera|Influenza;The Black Death;Malaria
What did the 1848 Public Health Act allow towns to set up?|Local boards of health|The NHS;Free hospitals;Compulsory vaccination
What did the 1875 Public Health Act do that the 1848 Act had not?|Made councils provide clean water and sewers|Created the NHS;Banned vaccination;Closed workhouses
`],
  "hi-eliz-2": ["history", "Elizabethan England: culture", `
Which playwright, born the same year as Shakespeare, wrote Doctor Faustus?|Christopher Marlowe|Ben Jonson;John Milton;Thomas Hardy
Where were many of Shakespeare's plays performed from 1599?|The Globe Theatre|The Tower of London;Hampton Court;Westminster Abbey
What happened in 1588 that showed England's naval strength?|The defeat of the Spanish Armada|The Battle of Hastings;The signing of Magna Carta;The Battle of Bosworth
Which explorer sailed around the world between 1577 and 1580?|Francis Drake|Walter Raleigh;Christopher Columbus;James Cook
`],
  "hi-eliz-3": ["history", "Elizabethan England: religion", `
Which 1559 act made everyone use the Book of Common Prayer?|The Act of Uniformity|The Act of Supremacy;The Act of Settlement;The Poor Law
Which 1559 act made Elizabeth Supreme Governor of the Church of England?|The Act of Supremacy|The Act of Uniformity;The Act of Union;The Bill of Rights
What were Catholics who refused to attend Church of England services called?|Recusants|Puritans;Quakers;Methodists
What was the usual punishment for not attending church?|A fine|Exile;Execution;Flogging
`]
});
