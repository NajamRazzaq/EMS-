
module.exports.login = async (req, res) => {
    let user = await userModel.findOne({email : req.body.email});
    res.send(user);
}