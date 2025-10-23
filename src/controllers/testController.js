async function pingRequest(req,res){
    const response = await this.testService.pingCheck();
    console.log(this.testService);
    return res.send({data:response});
}
module.exports = {pingRequest};