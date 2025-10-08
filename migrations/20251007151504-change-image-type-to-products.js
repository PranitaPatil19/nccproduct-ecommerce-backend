'use strict';

import { DataTypes } from 'sequelize';

/** @type {import('sequelize-cli').Migration} */
export default  {
  async up (queryInterface, Sequelize) {
    

    //Modify the "image_url" column in te "products table"
    return queryInterface.changeColumn('products', 'image_url', {
      //Change the datatype from string(limited length) to TEXT (for longer image URLs or base64 data)
      type:DataTypes.TEXT,

      //ALLOW NULL values in this column 
      allowNull: true,
    });

  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */

    //Reverts the column type back to STRING if the migration is undone
    return queryInterface.changeColumn('products', 'image_url', {
      type: DataTypes.STRING,
      allowNull:true,
    })
  }
};