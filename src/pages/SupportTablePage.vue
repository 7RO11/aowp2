<script setup>
import NavBar from '@/components/NavBar.vue'
</script>
<template>
  <NavBar />
  <p>This page contains tables with each profession's fixed ability for each weapon type.</p>
  <p>
    Skill Factor is a multiplier used when calculating how much IP it costs to increase a skill on
    your characer. It has a range between 1 and 4. Lower is better
  </p>
  <p>
    Major lines are those that can increase a skill by at least 70. Minor lines increase the skill
    by less than 70. In the case of perks, lines that use the skill as an attack skill but do not
    increase it are minor.
  </p>
  <h3>Artillery Weapon Support</h3>
  <p>Adventurers, Agents, Fixers, Soldiers, Traders</p>
  <table>
    <tbody>
      <tr>
        <th>Weapon Type</th>
        <th>Eye</th>
        <th>Brain</th>
        <th>Ear</th>
        <th>Right Arm</th>
        <th>Chest</th>
        <th>Left Arm</th>
        <th>Right Wrist</th>
        <th>Waist</th>
        <th>Left Wrist</th>
        <th>Right Hand</th>
        <th>Legs</th>
        <th>Left Hand</th>
        <th>Feet</th>
      </tr>
      <tr>
        <td>1 Handed Blunt</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>2 Handed Blunt</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>1 Handed Edged</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>2 Handed Edged</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Martial Arts</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Melee Energy</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Piercing</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Assault Rifle</td>
        <td>X</td>
        <td></td>
        <td></td>
        <td>X</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td>X</td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Bow</td>
        <td>X</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td>X</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Grenade</td>
        <td>X</td>
        <td></td>
        <td></td>
        <td>X</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td>X</td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Pistol</td>
        <td>X</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td>X</td>
        <td></td>
        <td></td>
        <td>X</td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Ranged Energy</td>
        <td>X</td>
        <td>X</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td>X</td>
        <td></td>
      </tr>
      <tr>
        <td>Rifle</td>
        <td>X</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td>X</td>
        <td></td>
        <td>X</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Shotgun</td>
        <td></td>
        <td></td>
        <td></td>
        <td>X</td>
        <td></td>
        <td></td>
        <td></td>
        <td>X</td>
        <td></td>
        <td>X</td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Sub-Machine Gun</td>
        <td></td>
        <td></td>
        <td></td>
        <td>X</td>
        <td>X</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td>X</td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
    </tbody>
  </table>
  <h3>Control Weapon Support</h3>
  <p>Bureaucrats, Engineers, Meta-Physicists, Traders</p>
  <table>
    <tbody>
      <tr>
        <th>Weapon Type</th>
        <th>Eye</th>
        <th>Brain</th>
        <th>Ear</th>
        <th>Right Arm</th>
        <th>Chest</th>
        <th>Left Arm</th>
        <th>Right Wrist</th>
        <th>Waist</th>
        <th>Left Wrist</th>
        <th>Right Hand</th>
        <th>Legs</th>
        <th>Left Hand</th>
        <th>Feet</th>
      </tr>
      <tr>
        <td>1 Handed Blunt</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>2 Handed Blunt</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>1 Handed Edged</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>2 Handed Edged</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Martial Arts</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Melee Energy</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Piercing</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td>X</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Assault Rifle</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Bow</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Grenade</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Pistol</td>
        <td>X</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td>X</td>
        <td></td>
        <td></td>
        <td>X</td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Ranged Energy</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Rifle</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Shotgun</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Sub-Machine Gun</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
    </tbody>
  </table>
  <h3>Extermination Weapon Support</h3>
  <p>Bureaucrats, Meta-Physicists, Nano-Technicians</p>
  <table>
    <tbody>
      <tr>
        <th>Weapon Type</th>
        <th>Eye</th>
        <th>Brain</th>
        <th>Ear</th>
        <th>Right Arm</th>
        <th>Chest</th>
        <th>Left Arm</th>
        <th>Right Wrist</th>
        <th>Waist</th>
        <th>Left Wrist</th>
        <th>Right Hand</th>
        <th>Legs</th>
        <th>Left Hand</th>
        <th>Feet</th>
      </tr>
      <tr>
        <td>1 Handed Blunt</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>2 Handed Blunt</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>1 Handed Edged</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>2 Handed Edged</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Martial Arts</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Melee Energy</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Piercing</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Assault Rifle</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Bow</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Grenade</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Pistol</td>
        <td>X</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td>X</td>
        <td></td>
        <td></td>
        <td>X</td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Ranged Energy</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Rifle</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Shotgun</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Sub-Machine Gun</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
    </tbody>
  </table>
  <h3>Infantry Weapon Support</h3>
  <p>Adventurers, Enforcers, Keepers, Martial Artists</p>
  <table>
    <tbody>
      <tr>
        <th>Weapon Type</th>
        <th>Eye</th>
        <th>Brain</th>
        <th>Ear</th>
        <th>Right Arm</th>
        <th>Chest</th>
        <th>Left Arm</th>
        <th>Right Wrist</th>
        <th>Waist</th>
        <th>Left Wrist</th>
        <th>Right Hand</th>
        <th>Legs</th>
        <th>Left Hand</th>
        <th>Feet</th>
      </tr>
      <tr>
        <td>1 Handed Blunt</td>
        <td></td>
        <td></td>
        <td></td>
        <td>X</td>
        <td></td>
        <td></td>
        <td>X</td>
        <td></td>
        <td></td>
        <td>X</td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>2 Handed Blunt</td>
        <td></td>
        <td></td>
        <td></td>
        <td>X</td>
        <td>X</td>
        <td>X</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>1 Handed Edged</td>
        <td></td>
        <td></td>
        <td></td>
        <td>X</td>
        <td></td>
        <td></td>
        <td>X</td>
        <td></td>
        <td></td>
        <td>X</td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>2 Handed Edged</td>
        <td></td>
        <td></td>
        <td></td>
        <td>X</td>
        <td></td>
        <td>X</td>
        <td></td>
        <td>X</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Martial Arts</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td>X</td>
        <td></td>
        <td></td>
        <td>X</td>
      </tr>
      <tr>
        <td>Melee Energy</td>
        <td></td>
        <td>X</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td>X</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Piercing</td>
        <td></td>
        <td></td>
        <td></td>
        <td>X</td>
        <td></td>
        <td>X</td>
        <td></td>
        <td>X</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Assault Rifle</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Bow</td>
        <td></td>
        <td></td>
        <td></td>
        <td>X</td>
        <td></td>
        <td>X</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Grenade</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Pistol</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Ranged Energy</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td>X</td>
        <td></td>
      </tr>
      <tr>
        <td>Rifle</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td>X</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Shotgun</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Sub-Machine Gun</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
    </tbody>
  </table>
  <h3>Support Weapon Support</h3>
  <p>Adventurers, Doctors, Fixers, Keepers, Martial Artists, Meta-Physicists, Traders</p>
  <table>
    <tbody>
      <tr>
        <th>Weapon Type</th>
        <th>Eye</th>
        <th>Brain</th>
        <th>Ear</th>
        <th>Right Arm</th>
        <th>Chest</th>
        <th>Left Arm</th>
        <th>Right Wrist</th>
        <th>Waist</th>
        <th>Left Wrist</th>
        <th>Right Hand</th>
        <th>Legs</th>
        <th>Left Hand</th>
        <th>Feet</th>
      </tr>
      <tr>
        <td>1 Handed Blunt</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>2 Handed Blunt</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>1 Handed Edged</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>2 Handed Edged</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Martial Arts</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td>X</td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Melee Energy</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Piercing</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Assault Rifle</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Bow</td>
        <td>X</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td>X</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Grenade</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Pistol</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Ranged Energy</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Rifle</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Shotgun</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>Sub-Machine Gun</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
    </tbody>
  </table>
  <h3>Adventurer Weapon Support</h3>
  <table>
    <tbody>
      <tr>
        <th>Weapon Type</th>
        <th>Skill Factor</th>
        <th>Program Upgrades</th>
        <th>SL Perk Lines</th>
        <th>AI Perk Lines</th>
        <th>Research Perk Lines</th>
        <th>Symbiants</th>
      </tr>
      <tr>
        <td>1 Handed Blunt</td>
        <td>1.5</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>Infantry</td>
      </tr>
      <tr>
        <td>2 Handed Blunt</td>
        <td>1.5</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>Infantry</td>
      </tr>
      <tr>
        <td>1 Handed Edged</td>
        <td>1</td>
        <td>1 major</td>
        <td>2 major, 1 minor</td>
        <td>None</td>
        <td>1 major, 1 minor</td>
        <td>Infantry</td>
      </tr>
      <tr>
        <td>2 Handed Edged</td>
        <td>1.5</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>Infantry</td>
      </tr>
      <tr>
        <td>Martial Arts</td>
        <td>2.8</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>Infantry, Support</td>
      </tr>
      <tr>
        <td>Melee Energy</td>
        <td>1.5</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>Infantry</td>
      </tr>
      <tr>
        <td>Piercing</td>
        <td>1.5</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>Infantry</td>
      </tr>
      <tr>
        <td>Assault Rifle</td>
        <td>1.6</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>Artillery</td>
      </tr>
      <tr>
        <td>Bow</td>
        <td>1.8</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>Artillery, Infantry, Support</td>
      </tr>
      <tr>
        <td>Grenade</td>
        <td>1.6</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>Artillery</td>
      </tr>
      <tr>
        <td>Pistol</td>
        <td>1</td>
        <td>1 major</td>
        <td>1 major, 1 minor</td>
        <td>None</td>
        <td>1 major, 1 minor</td>
        <td>Artillery</td>
      </tr>
      <tr>
        <td>Ranged Energy</td>
        <td>2.4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>Artillery, Infantry</td>
      </tr>
      <tr>
        <td>Rifle</td>
        <td>1.7</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>Artillery, Infantry</td>
      </tr>
      <tr>
        <td>Shotgun</td>
        <td>2.4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>Artillery</td>
      </tr>
      <tr>
        <td>Sub-Machine Gun</td>
        <td>2.5</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>Artillery</td>
      </tr>
    </tbody>
  </table>
  <h3>Agent Weapon Support</h3>
  <p>FP Trader wrangle transfers are not included. FP Soldier's "Total Focus" is included.</p>
  <table>
    <tbody>
      <tr>
        <th>Weapon Type</th>
        <th>Skill Factor</th>
        <th>Program Upgrades</th>
        <th>SL Perk Lines</th>
        <th>AI Perk Lines</th>
        <th>Research Perk Lines</th>
        <th>Symbiants</th>
      </tr>
      <tr>
        <td>1 Handed Blunt</td>
        <td>1.6</td>
        <td>1 major (FP), 1 minor (FP)</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>2 Handed Blunt</td>
        <td>2.5</td>
        <td>1 major (FP)</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>1 Handed Edged</td>
        <td>2</td>
        <td>1 major (FP)</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>2 Handed Edged</td>
        <td>2.5</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Martial Arts</td>
        <td>2.8</td>
        <td>2 major (FP), 1 minor (FP)</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Melee Energy</td>
        <td>1.5</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Piercing</td>
        <td>2.5</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Assault Rifle</td>
        <td>3</td>
        <td>2 minor (FP)</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>Artillery</td>
      </tr>
      <tr>
        <td>Bow</td>
        <td>2</td>
        <td>1 minor (FP)</td>
        <td>None</td>
        <td>1 major</td>
        <td>None</td>
        <td>Artillery</td>
      </tr>
      <tr>
        <td>Grenade</td>
        <td>1.6</td>
        <td>1 major (FP), 1 minor (FP)</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>Artillery</td>
      </tr>
      <tr>
        <td>Pistol</td>
        <td>1.8</td>
        <td>2 major (FP), 1 minor (FP)</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>Artillery</td>
      </tr>
      <tr>
        <td>Ranged Energy</td>
        <td>2.5</td>
        <td>1 major (FP), 1 minor (FP)</td>
        <td>1 minor</td>
        <td>None</td>
        <td>None</td>
        <td>Artillery</td>
      </tr>
      <tr>
        <td>Rifle</td>
        <td>1.3</td>
        <td>1 major, 1 minor (FP)</td>
        <td>1 major, 2 minor</td>
        <td>None</td>
        <td>1 major</td>
        <td>Artillery</td>
      </tr>
      <tr>
        <td>Shotgun</td>
        <td>3.2</td>
        <td>1 minor (FP)</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>Artillery</td>
      </tr>
      <tr>
        <td>Sub-Machine Gun</td>
        <td>2.5</td>
        <td>2 minor (FP)</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>Artillery</td>
      </tr>
    </tbody>
  </table>
  <h3>Bureaucrat Weapon Support</h3>
  <table>
    <tbody>
      <tr>
        <th>Weapon Type</th>
        <th>Skill Factor</th>
        <th>Program Upgrades</th>
        <th>SL Perk Lines</th>
        <th>AI Perk Lines</th>
        <th>Research Perk Lines</th>
        <th>Symbiants</th>
      </tr>
      <tr>
        <td>1 Handed Blunt</td>
        <td>3.2</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>2 Handed Blunt</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>1 Handed Edged</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>2 Handed Edged</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Martial Arts</td>
        <td>2.8</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Melee Energy</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Piercing</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>Control</td>
      </tr>
      <tr>
        <td>Assault Rifle</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Bow</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Grenade</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Pistol</td>
        <td>1.6</td>
        <td>1 minor</td>
        <td>1 major</td>
        <td>None</td>
        <td>1 major, 1 minor</td>
        <td>Control, Extermination</td>
      </tr>
      <tr>
        <td>Ranged Energy</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Rifle</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Shotgun</td>
        <td>3.2</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Sub-Machine Gun</td>
        <td>3.2</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
    </tbody>
  </table>
  <h3>Doctor Weapon Support</h3>
  <table>
    <tbody>
      <tr>
        <th>Weapon Type</th>
        <th>Skill Factor</th>
        <th>Program Upgrades</th>
        <th>SL Perk Lines</th>
        <th>AI Perk Lines</th>
        <th>Research Perk Lines</th>
        <th>Symbiants</th>
      </tr>
      <tr>
        <td>1 Handed Blunt</td>
        <td>2.4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>2 Handed Blunt</td>
        <td>3.2</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>1 Handed Edged</td>
        <td>2.4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>2 Handed Edged</td>
        <td>3.2</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Martial Arts</td>
        <td>2.0</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>1 major</td>
        <td>Support</td>
      </tr>
      <tr>
        <td>Melee Energy</td>
        <td>3.2</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Piercing</td>
        <td>2.4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Assault Rifle</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Bow</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>Support</td>
      </tr>
      <tr>
        <td>Grenade</td>
        <td>3.2</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Pistol</td>
        <td>1.6</td>
        <td>1 minor</td>
        <td>1 major</td>
        <td>None</td>
        <td>1 major</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Ranged Energy</td>
        <td>4.0</td>
        <td>None</td>
        <td>1 major</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Rifle</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Shotgun</td>
        <td>2.4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>1 major</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Sub-Machine Gun</td>
        <td>3.2</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
    </tbody>
  </table>
  <h3>Enforcer Weapon Support</h3>
  <table>
    <tbody>
      <tr>
        <th>Weapon Type</th>
        <th>Skill Factor</th>
        <th>Program Upgrades</th>
        <th>SL Perk Lines</th>
        <th>AI Perk Lines</th>
        <th>Research Perk Lines</th>
        <th>Symbiants</th>
      </tr>
      <tr>
        <td>1 Handed Blunt</td>
        <td>1</td>
        <td>1 major, 1 minor</td>
        <td>1 major</td>
        <td>None</td>
        <td>1 major, 1 minor</td>
        <td>Infantry</td>
      </tr>
      <tr>
        <td>2 Handed Blunt</td>
        <td>1.4</td>
        <td>1 major</td>
        <td>1 major</td>
        <td>None</td>
        <td>1 major, 1 minor</td>
        <td>Infantry</td>
      </tr>
      <tr>
        <td>1 Handed Edged</td>
        <td>1</td>
        <td>1 major</td>
        <td>1 major</td>
        <td>None</td>
        <td>1 major, 1 minor</td>
        <td>Infantry</td>
      </tr>
      <tr>
        <td>2 Handed Edged</td>
        <td>1</td>
        <td>1 major</td>
        <td>1 major</td>
        <td>None</td>
        <td>1 major, 1 minor</td>
        <td>Infantry</td>
      </tr>
      <tr>
        <td>Martial Arts</td>
        <td>1.6</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>Infantry</td>
      </tr>
      <tr>
        <td>Melee Energy</td>
        <td>1.8</td>
        <td>1 major</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>Infantry</td>
      </tr>
      <tr>
        <td>Piercing</td>
        <td>1</td>
        <td>1 major</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>Infantry</td>
      </tr>
      <tr>
        <td>Assault Rifle</td>
        <td>3.5</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Bow</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>Infantry</td>
      </tr>
      <tr>
        <td>Grenade</td>
        <td>2.5</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Pistol</td>
        <td>3</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Ranged Energy</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>Infantry</td>
      </tr>
      <tr>
        <td>Rifle</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>Infantry</td>
      </tr>
      <tr>
        <td>Shotgun</td>
        <td>2.5</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Sub-Machine Gun</td>
        <td>2.5</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
    </tbody>
  </table>
  <h3>Engineer Weapon Support</h3>
  <table>
    <tbody>
      <tr>
        <th>Weapon Type</th>
        <th>Skill Factor</th>
        <th>Program Upgrades</th>
        <th>SL Perk Lines</th>
        <th>AI Perk Lines</th>
        <th>Research Perk Lines</th>
        <th>Symbiants</th>
      </tr>
      <tr>
        <td>1 Handed Blunt</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>2 Handed Blunt</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>1 Handed Edged</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>2 Handed Edged</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Martial Arts</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Melee Energy</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Piercing</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Assault Rifle</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Bow</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Grenade</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Pistol</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Ranged Energy</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Rifle</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Shotgun</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Sub-Machine Gun</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
    </tbody>
  </table>
  <h3>Fixer Weapon Support</h3>
  <table>
    <tbody>
      <tr>
        <th>Weapon Type</th>
        <th>Skill Factor</th>
        <th>Program Upgrades</th>
        <th>SL Perk Lines</th>
        <th>AI Perk Lines</th>
        <th>Research Perk Lines</th>
        <th>Symbiants</th>
      </tr>
      <tr>
        <td>1 Handed Blunt</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>2 Handed Blunt</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>1 Handed Edged</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>2 Handed Edged</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Martial Arts</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Melee Energy</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Piercing</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Assault Rifle</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Bow</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Grenade</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Pistol</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Ranged Energy</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Rifle</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Shotgun</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Sub-Machine Gun</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
    </tbody>
  </table>
  <h3>Keeper Weapon Support</h3>
  <table>
    <tbody>
      <tr>
        <th>Weapon Type</th>
        <th>Skill Factor</th>
        <th>Program Upgrades</th>
        <th>SL Perk Lines</th>
        <th>AI Perk Lines</th>
        <th>Research Perk Lines</th>
        <th>Symbiants</th>
      </tr>
      <tr>
        <td>1 Handed Blunt</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>2 Handed Blunt</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>1 Handed Edged</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>2 Handed Edged</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Martial Arts</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Melee Energy</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Piercing</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Assault Rifle</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Bow</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Grenade</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Pistol</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Ranged Energy</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Rifle</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Shotgun</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Sub-Machine Gun</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
    </tbody>
  </table>
  <h3>Martial Artist Weapon Support</h3>
  <table>
    <tbody>
      <tr>
        <th>Weapon Type</th>
        <th>Skill Factor</th>
        <th>Program Upgrades</th>
        <th>SL Perk Lines</th>
        <th>AI Perk Lines</th>
        <th>Research Perk Lines</th>
        <th>Symbiants</th>
      </tr>
      <tr>
        <td>1 Handed Blunt</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>2 Handed Blunt</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>1 Handed Edged</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>2 Handed Edged</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Martial Arts</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Melee Energy</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Piercing</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Assault Rifle</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Bow</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Grenade</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Pistol</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Ranged Energy</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Rifle</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Shotgun</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Sub-Machine Gun</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
    </tbody>
  </table>
  <h3>Meta-Physicist Weapon Support</h3>
  <table>
    <tbody>
      <tr>
        <th>Weapon Type</th>
        <th>Skill Factor</th>
        <th>Program Upgrades</th>
        <th>SL Perk Lines</th>
        <th>AI Perk Lines</th>
        <th>Research Perk Lines</th>
        <th>Symbiants</th>
      </tr>
      <tr>
        <td>1 Handed Blunt</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>2 Handed Blunt</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>1 Handed Edged</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>2 Handed Edged</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Martial Arts</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Melee Energy</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Piercing</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Assault Rifle</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Bow</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Grenade</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Pistol</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Ranged Energy</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Rifle</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Shotgun</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Sub-Machine Gun</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
    </tbody>
  </table>
  <h3>Nano-Technician Weapon Support</h3>
  <table>
    <tbody>
      <tr>
        <th>Weapon Type</th>
        <th>Skill Factor</th>
        <th>Program Upgrades</th>
        <th>SL Perk Lines</th>
        <th>AI Perk Lines</th>
        <th>Research Perk Lines</th>
        <th>Symbiants</th>
      </tr>
      <tr>
        <td>1 Handed Blunt</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>2 Handed Blunt</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>1 Handed Edged</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>2 Handed Edged</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Martial Arts</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Melee Energy</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Piercing</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Assault Rifle</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Bow</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Grenade</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Pistol</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Ranged Energy</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Rifle</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Shotgun</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Sub-Machine Gun</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
    </tbody>
  </table>
  <h3>Shade Weapon Support</h3>
  <table>
    <tbody>
      <tr>
        <th>Weapon Type</th>
        <th>Skill Factor</th>
        <th>Program Upgrades</th>
        <th>SL Perk Lines</th>
        <th>AI Perk Lines</th>
        <th>Research Perk Lines</th>
        <th>Symbiants</th>
      </tr>
      <tr>
        <td>1 Handed Blunt</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>2 Handed Blunt</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>1 Handed Edged</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>2 Handed Edged</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Martial Arts</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Melee Energy</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Piercing</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Assault Rifle</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Bow</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Grenade</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Pistol</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Ranged Energy</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Rifle</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Shotgun</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Sub-Machine Gun</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
    </tbody>
  </table>
  <h3>Soldier Weapon Support</h3>
  <table>
    <tbody>
      <tr>
        <th>Weapon Type</th>
        <th>Skill Factor</th>
        <th>Program Upgrades</th>
        <th>SL Perk Lines</th>
        <th>AI Perk Lines</th>
        <th>Research Perk Lines</th>
        <th>Symbiants</th>
      </tr>
      <tr>
        <td>1 Handed Blunt</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>2 Handed Blunt</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>1 Handed Edged</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>2 Handed Edged</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Martial Arts</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Melee Energy</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Piercing</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Assault Rifle</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Bow</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Grenade</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Pistol</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Ranged Energy</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Rifle</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Shotgun</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Sub-Machine Gun</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
    </tbody>
  </table>
  <h3>Trader Weapon Support</h3>
  <table>
    <tbody>
      <tr>
        <th>Weapon Type</th>
        <th>Skill Factor</th>
        <th>Program Upgrades</th>
        <th>SL Perk Lines</th>
        <th>AI Perk Lines</th>
        <th>Research Perk Lines</th>
        <th>Symbiants</th>
      </tr>
      <tr>
        <td>1 Handed Blunt</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>2 Handed Blunt</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>1 Handed Edged</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>2 Handed Edged</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Martial Arts</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Melee Energy</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Piercing</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Assault Rifle</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Bow</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Grenade</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Pistol</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Ranged Energy</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Rifle</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Shotgun</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
      <tr>
        <td>Sub-Machine Gun</td>
        <td>4</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
        <td>None</td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped>
table {
  margin-bottom: 1%;
  min-width: 12%;
}
@media screen and (min-width: 1024px) {
  th {
    min-width: 5em;
  }
}
td {
  padding: 2px 4px 2px 4px;
  text-align: center;
}
@media (prefers-color-scheme: dark) {
  tr:nth-child(even) {
    background-color: var(--dark-table);
  }
}
@media (prefers-color-scheme: light) {
  tr:nth-child(even) {
    background-color: whitesmoke;
  }
}
</style>
