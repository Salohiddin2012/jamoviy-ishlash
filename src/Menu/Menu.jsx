import React from 'react';
import { Tabs, Card } from 'antd';
import './Menu.css';
import 'antd/dist/reset.css'; 


const { TabPane } = Tabs;

const Menu = () => {
  return (
    <div className="menu-wrapper">
      <nav className="navbar">
        <div className="navbar-left">
          <span className="menu-icon">≡</span>
          <span className="logo">QITCHEN</span>
        </div>
        <div className="navbar-right">
          <a href="#menu">MENU</a>
          <a href="#about">ABOUT</a>
          <a href="#book">BOOK A TABLE</a>
        </div>
      </nav>

      <div className="menu-container">
        <div className="menu-left">
          <h1 className="menu-title">MENU</h1>
        </div>

        <div className="menu-right">
          <Tabs defaultActiveKey="1" tabPosition="top" className="menu-tabs">
            
            <TabPane tab="MAKI" key="1">
              <Card title="Spicy Tuna Maki - $6" bordered={false}>
                Tuna, chili sauce, sesame.
              </Card>
              <Card title="Mango Maki - $6" bordered={false}>
                Fresh mango, avocado, sesame.
              </Card>
              <Card title="Salmon Maki - $6" bordered={false}>
                Salmon, rice, seaweed.
              </Card>
              <Card title="Tuna Maki - $6" bordered={false}>
                Tuna, rice, seaweed.
              </Card>
            </TabPane>

            
            <TabPane tab="URAMAKI" key="2">
              <Card title="Volcano Delight - $12" bordered={false}>
                Spicy tuna, jalapeños, special sauce.
              </Card>
              <Card title="Rainbow Fusion - $12" bordered={false}>
                Salmon, tuna, avocado, assorted fish.
              </Card>
              <Card title="Dragon Elegance - $12" bordered={false}>
                Eel, cucumber, avocado topping.
              </Card>
              <Card title="Sunset Symphony - $12" bordered={false}>
                Salmon, tuna, mango, cream cheese.
              </Card>
            </TabPane>


            <TabPane tab="SPECIAL ROLLS" key="3">
              <Card title="Sunrise Bliss - $16" bordered={false}>
                Shrimp tempura, spicy mayo, avocado.
              </Card>
              <Card title="Mango Tango Fusion - $16" bordered={false}>
                Tuna, mango, special sauce.
              </Card>
              <Card title="Truffle Indulgence - $16" bordered={false}>
                Salmon, truffle oil, cream cheese.
              </Card>
              <Card title="Pacific Firecracker - $16" bordered={false}>
                Spicy crab, jalapeños, chili sauce.
              </Card>
              <Card title="Eternal Eel Enchantment - $16" bordered={false}>
                Eel, avocado, teriyaki glaze.
              </Card>
            </TabPane>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default Menu;
