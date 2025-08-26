import React, { Component } from 'react'
type Student = {
    subject:string[]
}
export default class SubjectList extends Component<{}, Student> {
    constructor(props: {}) {
        super(props);
        this.state = {
            subject:["Toán","Văn","Anh","Hóa","Sinh"]
        }
    }
  render() {
    return (
        <div style={{ background: "black", color: "white", width: "500px", height: "400px", textAlign:"center",marginTop:"10px"}}>
            <h3 style={{ fontSize: "40px" }}><span >📚</span> Danh sách môn học</h3>
            <div style={{listStyle:"none", padding:"10px 80px", textAlign:"center"}}>
                {this.state.subject.map((item,index) => (
                    <div key={index} style={{background:"#e0f7fa",color:"#44929cff",margin:"10px 0",padding:"10px",borderRadius:"10px",fontWeight:"bold",width:"300px"}}>{item}</div>
                ))}
            </div>           
        </div>
    )
  }
}
