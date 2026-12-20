import express from 'express';

const profileRouter = express.Router();

interface Profile {
    region: string;
    playerName: string;
    tag: string;
}

profileRouter.get('/:region/:playerName/:tag', async (req, res) => {
    const { region, playerName, tag } = req.params as Profile;
    console.log(region, playerName, tag);

    res.send('Profile route');
});

export default profileRouter;
