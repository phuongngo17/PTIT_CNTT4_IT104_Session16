import React, { Component } from 'react'
import SubjectList from './components/PTIT_CNTT4_IT104_SESSION16_EXERCISE01/SubjectList'
import LoginStatus from './components/PTIT_CNTT4_IT104_SESSION16_EXERCISE02/LoginStatus'
import Bai3 from './components/PTIT_CNTT4_IT104_SESSION16_EXERCISE03/Bai3'
import ClickCounter from './components/PTIT_CNTT4_IT104_SESSION16_EXERCISE04/ClickCounter'
import UserForm from './components/PTIT_CNTT4_IT104_SESSION16_EXERCISE05/UserForm'
import ProductList from './components/PTIT_CNTT4_IT104_SESSION16_EXERCISE07/ProductList'
import ProductLists from './components/PTIT_CNTT4_IT104_SESSION16_EXERCISE08/ProductLists'
import Bai06 from './components/PTIT_CNTT4_IT104_SESSION16_EXERCISE06/Bai6'

export default class App extends Component {
  render() {
    return (
      <div>
        <SubjectList></SubjectList>
        <hr />
        <LoginStatus></LoginStatus>
        <hr />
        <Bai3></Bai3>
        <hr />
        <ClickCounter></ClickCounter>
        <hr />
        <UserForm></UserForm>
        <hr />
        <Bai06></Bai06>
        <hr />
        <ProductList></ProductList>
        <hr />
        <ProductLists></ProductLists>
      </div>

    )
  }
}
