const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data.json');

app.use(express.json());

// Serve static frontend files
app.use(express.static(__dirname));

// Seed data
const seedData = {
    posts: [
        { id: '1', title: 'Onderhoudseizoen(23-4) met Canva in slidepost', date: '2026-06-10', status: 'published', category: 'Keringhuis/events', content: '### Onderhoudseizoen\n\nHet onderhoudseizoen is weer begonnen! Met Canva maken we onze slideposts voor de Maeslantkering.\n\n**#Maeslantkering #Onderhoud #Waterveiligheid', notionUrl: 'https://app.notion.com/p/1ba979ab5a17805bb66fe3b9ff4c3105' },
        { id: '2', title: 'Terugblik Delfland', date: '2026-06-24', status: 'published', category: 'Keringhuis/events', content: '### Terugblik Delfland\n\nEen mooie dag bij Delfland met veel interesse in onze keringen. Bedankt aan iedereen die langs is gekomen!\n\n**#Delfland #Keringhuis #Waterschap', notionUrl: 'https://app.notion.com/p/1ba979ab5a17805bb66fe3b9ff4c3105' },
        { id: '3', title: 'I-Storm overleg: onderhoud, uitwisselen/elkaar ondersteunen', date: '2026-05-15', status: 'published', category: 'Samenwerkingen', content: '### I-Storm Samenwerking\n\nProductief overleg met I-Storm over onderhoud en ondersteuning. Samen staan we sterker in waterveiligheid!\n\n**#IStorm #Samenwerking #Innovatie', notionUrl: 'https://app.notion.com/p/1c2979ab5a17807aaa58f3d834409792' },
        { id: '4', title: 'Keringhuis 30 jaar', date: '2026-07-01', status: 'published', category: 'Keringhuis/events', content: '### 30 Jaar Keringhuis\n\nDit jaar vieren we dat het Keringhuis 30 jaar bestaat! Een mijlpaal voor waterveiligheid in Nederland.\n\n**#Keringhuis30 #Jubileum #Waterveiligheid', notionUrl: 'https://app.notion.com/p/35b979ab5a17807ca6dac41658061f88' },
        { id: '5', title: "'s Werelds grootste autonome robot", date: '2026-03-20', status: 'published', category: 'Kennisdeling en innovatie', content: "### 's Werelds grootste autonome robot\n\nDe Maeslantkering: een technisch wonder dat automatisch sluit bij storm. Ontdek hoe deze 22.000 ton wegende robot werkt!\n\n**#Maeslantkering #Innovatie #Robotica", notionUrl: 'https://app.notion.com/p/321979ab5a1780829e02d2171f174006' },
        { id: '6', title: 'Sluitproces Maeslantkering', date: '2026-04-01', status: 'published', category: 'Kennisdeling en innovatie', content: '### Sluitproces Maeslantkering\n\nHoe werkt het sluitproces van de Maeslantkering? Een complex systeem dat binnen 2 uur de kering sluit bij storm.\n\n**#Sluitproces #Maeslantkering #Techniek', notionUrl: 'https://app.notion.com/p/321979ab5a178004b26af0acd0775767' },
        { id: '7', title: 'Vernieuwing in het Keringhuis', date: '2026-05-05', status: 'published', category: 'Keringhuis/events', content: '### Vernieuwing in het Keringhuis\n\nNieuwe exposities en interactieve elementen in het Keringhuis. Kom langs en ontdek de wereld van waterveiligheid!\n\n**#Keringhuis #Expositie #Vernieuwing', notionUrl: 'https://app.notion.com/p/2be979ab5a1780f2a4c9d0049e6d20ee' },
        { id: '8', title: 'Wereld Waterdag 22 maart 2026', date: '2026-03-22', status: 'published', category: 'Opleidingsinstituut', content: '### Wereld Waterdag 2026\n\nOp 22 maart vieren we Wereld Waterdag. Een dag om stil te staan bij het belang van water en waterveiligheid.\n\n**#WereldWaterdag #Waterveiligheid #Duurzaamheid', notionUrl: 'https://app.notion.com/p/329979ab5a17808594f2e6cf3fa79a86' },
        { id: '9', title: 'Nieuwe expo', date: '2026-07-07', status: 'scheduled', category: 'Keringhuis/events', content: '### Nieuwe Expo\n\nBinnenkort openen we een nieuwe expositie in het Keringhuis. Blijf op de hoogte!\n\n**#NieuweExpo #Keringhuis #KomLangs', notionUrl: '' },
        { id: '10', title: 'Teamuitje Keringhuis', date: '2026-10-09', status: 'scheduled', category: 'Keringhuis/events', content: '### Teamuitje Keringhuis\n\nOp 9 oktober organiseren we een teamuitje. Meer informatie volgt!\n\n**#Teamuitje #Keringhuis #Samenwerking', notionUrl: 'https://app.notion.com/p/294979ab5a17805ab70bc19216daab62' },
        { id: '11', title: 'Recap testsluiting', date: '2026-08-15', status: 'scheduled', category: 'Keringhuis/events', content: '### Recap Testsluiting\n\nTerugblik op de testsluiting van de Maeslantkering. Hoe verliep het en wat hebben we geleerd?\n\n**#Testsluiting #Maeslantkering #Terugblik', notionUrl: 'https://app.notion.com/p/285979ab5a178044b494c31cd911a2c6' },
        { id: '12', title: 'Stormseizoen', date: '2026-09-01', status: 'scheduled', category: 'Keringhuis/events', content: '### Stormseizoen 2026\n\nHet stormseizoen nadert. Hoe bereiden we ons voor en wat betekent dit voor de keringen?\n\n**#Stormseizoen #Waterveiligheid #Voorbereiding', notionUrl: 'https://app.notion.com/p/285979ab5a1780a38052cd918a4d54d7' },
        { id: '13', title: 'Datum testsluiting bekend', date: '2026-06-22', status: 'scheduled', category: 'Keringhuis/events', content: '### Datum Testsluiting Bekend\n\nDe datum voor de volgende testsluiting van de Maeslantkering is bekend! Kom langs en zie het in actie.\n\n**#Testsluiting #Maeslantkering #Evenement', notionUrl: 'https://app.notion.com/p/380979ab5a1780ff8d4ad366b74b6b1f' },
    ]
};

// Read data file
function readData() {
    try {
        if (!fs.existsSync(DATA_FILE)) {
            fs.writeFileSync(DATA_FILE, JSON.stringify(seedData, null, 2), 'utf8');
            return seedData;
        }
        return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    } catch (error) {
        console.error('Error reading data:', error);
        return seedData;
    }
}

// Write data file
function writeData(data) {
    try {
        fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
        return true;
    } catch (error) {
        console.error('Error writing data:', error);
        return false;
    }
}

// API: Get all posts
app.get('/api/data', (req, res) => {
    res.json(readData());
});

// API: Save all posts
app.post('/api/data', (req, res) => {
    const { posts } = req.body;
    if (!Array.isArray(posts)) {
        return res.status(400).json({ error: 'Posts must be an array.' });
    }
    if (writeData({ posts })) {
        res.json({ message: 'Data saved successfully.' });
    } else {
        res.status(500).json({ error: 'Failed to save data.' });
    }
});

// Fallback
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`LinkedIn Planner Server running on port ${PORT}`);
    console.log(`Local: http://localhost:${PORT}`);
});
